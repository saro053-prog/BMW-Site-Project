import { db, initDatabase, seedDatabase } from './db.js';
import { BMW_VEHICLES } from '../src/data/vehiclesData.js';
import { FLAGSHIP_DEALERS } from '../src/data/dealersData.js';

const PORT = Number(process.env.PORT || 3001);

initDatabase();
seedDatabase(BMW_VEHICLES, FLAGSHIP_DEALERS);

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

async function readRequestBody(req) {
  if (typeof req.json === 'function') {
    try {
      return await req.json();
    } catch {
      return {};
    }
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function handleRequest(req, url) {
  const path = url.pathname;
  const method = req.method;

  if (method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  try {
    if (path === '/api/health' && method === 'GET') {
      const carCount = db.query('SELECT COUNT(*) as count FROM car_models').get().count;
      const dealerCount = db.query('SELECT COUNT(*) as count FROM dealerships').get().count;
      const bookingCount = db.query('SELECT COUNT(*) as count FROM test_drive_bookings').get().count;
      const exactSpecCount = db.query('SELECT COUNT(*) as count FROM exact_spec_reservations').get().count;
      const configCount = db.query('SELECT COUNT(*) as count FROM studio_configurations').get().count;
      const subCount = db.query('SELECT COUNT(*) as count FROM newsletter_subscribers').get().count;
      const userCount = db.query('SELECT COUNT(*) as count FROM users').get().count;

      return jsonResponse({
        status: 'ok',
        database: 'connected (SQLite Persistent WAL)',
        server_time: new Date().toISOString(),
        metrics: {
          cars_in_database: carCount,
          dealers_in_database: dealerCount,
          total_bookings_saved: bookingCount,
          exact_specs_saved: exactSpecCount,
          studio_configurations_saved: configCount,
          newsletter_subscribers: subCount,
          registered_users: userCount,
        },
      });
    }

    if (path === '/api/cars' && method === 'GET') {
      const category = url.searchParams.get('category');
      const search = url.searchParams.get('q');
      const sort = url.searchParams.get('sort');

      let query = 'SELECT * FROM car_models WHERE 1=1';
      const params = {};

      if (category && category !== 'All Models') {
        if (category === 'Electric Vehicles') {
          query += ' AND is_electric = 1';
        } else if (category === 'BMW M Models') {
          query += ' AND is_m = 1';
        } else {
          query += ' AND category = $category';
          params.$category = category;
        }
      }

      if (search) {
        query += ' AND (model_name LIKE $search OR series LIKE $search OR tagline LIKE $search)';
        params.$search = `%${search}%`;
      }

      if (sort === 'acceleration') {
        query += ' ORDER BY CAST(acceleration AS REAL) ASC';
      } else if (sort === 'power') {
        query += ' ORDER BY power_hp DESC';
      } else {
        query += ' ORDER BY series ASC';
      }

      const rows = db.query(query).all(params);
      const parsed = rows.map((r) => ({
        ...r,
        features: JSON.parse(r.features_json || '[]'),
        isElectric: Boolean(r.is_electric),
        isM: Boolean(r.is_m),
      }));

      return jsonResponse({ success: true, count: parsed.length, data: parsed });
    }

    if (path.startsWith('/api/cars/') && method === 'GET') {
      const id = path.replace('/api/cars/', '');
      const car = db.query('SELECT * FROM car_models WHERE id = ?').get(id);
      if (!car) {
        return jsonResponse({ success: false, error: 'Vehicle not found' }, 404);
      }
      return jsonResponse({
        success: true,
        data: {
          ...car,
          features: JSON.parse(car.features_json || '[]'),
          isElectric: Boolean(car.is_electric),
          isM: Boolean(car.is_m),
        },
      });
    }

    if (path === '/api/dealers' && method === 'GET') {
      const dealers = db.query('SELECT * FROM dealerships ORDER BY city ASC').all();
      const parsed = dealers.map((d) => ({
        ...d,
        features: JSON.parse(d.features_json || '[]'),
      }));
      return jsonResponse({ success: true, count: parsed.length, data: parsed });
    }

    if (path === '/api/bookings' && method === 'POST') {
      const body = await readRequestBody(req);

      const {
        car_model_id,
        dealership_id,
        customer_first_name,
        customer_last_name,
        customer_email,
        customer_phone,
        preferred_date,
        time_slot,
        has_license,
        notes,
        configured_paint_name,
        configured_paint_hex,
        configured_wheels,
        configured_interior,
        delivery_target_date,
        delivery_type,
        dealership_city,
      } = body;

      if (!customer_first_name || !customer_last_name || !customer_email || !customer_phone) {
        return jsonResponse({ success: false, error: 'Customer contact details are required.' }, 400);
      }

      if (!preferred_date || !time_slot) {
        return jsonResponse({ success: false, error: 'Appointment date and time slot are required.' }, 400);
      }

      const existingConflict = db.query(`
        SELECT id, booking_code, car_name, dealership_name, status
        FROM test_drive_bookings
        WHERE car_model_id = ?
          AND dealership_id = ?
          AND preferred_date = ?
          AND time_slot = ?
          AND status IN ('CONFIRMED', 'PENDING')
      `).get(car_model_id || '', dealership_id || '', preferred_date, time_slot);

      if (existingConflict) {
        return jsonResponse(
          {
            success: false,
            code: 'SLOT_ALREADY_BOOKED',
            error: `This vehicle (${existingConflict.car_name}) is already reserved at ${existingConflict.dealership_name} on ${preferred_date} for ${time_slot}. Please select a different timing or date.`,
          },
          409
        );
      }

      const car = db.query('SELECT model_name FROM car_models WHERE id = ?').get(car_model_id || '');
      const car_name = car ? car.model_name : 'BMW Flagship Vehicle';

      const dealer = db.query('SELECT name, city FROM dealerships WHERE id = ?').get(dealership_id || '');
      const resolved_dealership_name = dealer ? dealer.name : (body.dealership_name || 'BMW Welt Munich');
      const resolved_dealership_city = dealer ? dealer.city : (dealership_city || 'Munich, Germany');

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const booking_code = `BMW-TD-${randomNum}-M`;

      const insert = db.prepare(`
        INSERT INTO test_drive_bookings (
          booking_code, car_model_id, car_name, dealership_id, dealership_name, dealership_city,
          customer_first_name, customer_last_name, customer_email, customer_phone,
          preferred_date, time_slot, has_license, status,
          configured_paint_name, configured_paint_hex, configured_wheels, configured_interior,
          delivery_target_date, delivery_type, notes
        ) VALUES (
          $booking_code, $car_model_id, $car_name, $dealership_id, $dealership_name, $dealership_city,
          $customer_first_name, $customer_last_name, $customer_email, $customer_phone,
          $preferred_date, $time_slot, $has_license, 'PENDING',
          $configured_paint_name, $configured_paint_hex, $configured_wheels, $configured_interior,
          $delivery_target_date, $delivery_type, $notes
        )
      `);

      insert.run({
        $booking_code: booking_code,
        $car_model_id: car_model_id || 'bmw-m8-gran-coupe',
        $car_name: car_name,
        $dealership_id: dealership_id || 'bmw-madurai-atelier',
        $dealership_name: resolved_dealership_name,
        $dealership_city: resolved_dealership_city,
        $customer_first_name: customer_first_name.trim(),
        $customer_last_name: customer_last_name.trim(),
        $customer_email: customer_email.trim().toLowerCase(),
        $customer_phone: customer_phone.trim(),
        $preferred_date: preferred_date,
        $time_slot: time_slot,
        $has_license: has_license ? 1 : 0,
        $configured_paint_name: configured_paint_name || 'Isle of Man Green Metallic',
        $configured_paint_hex: configured_paint_hex || '#0d4a38',
        $configured_wheels: configured_wheels || '19"/20" M Double-Spoke 826 M',
        $configured_interior: configured_interior || 'Merino Black Leather with M Carbon Bucket Seats',
        $delivery_target_date: delivery_target_date || '',
        $delivery_type: delivery_type || 'Express Atelier Handover',
        $notes: notes || '',
      });

      console.log(`[BOOKING REQUEST] Recorded booking ${booking_code} for ${customer_first_name} ${customer_last_name} at ${resolved_dealership_name} (${resolved_dealership_city}) in SQLite.`);

      const savedBooking = db.query('SELECT * FROM test_drive_bookings WHERE booking_code = ?').get(booking_code);

      return jsonResponse(
        {
          success: true,
          message: 'Your Test Drive Request Has Been Submitted Successfully!',
          booking: savedBooking,
        },
        201
      );
    }

    if (path === '/api/bookings/busy-slots' && method === 'GET') {
      const car_id = url.searchParams.get('car_id');
      const dealer_id = url.searchParams.get('dealer_id');
      const date = url.searchParams.get('date');

      if (!car_id || !dealer_id || !date) {
        return jsonResponse({ success: true, busy_slots: [] });
      }

      const busyRows = db.query(`
        SELECT time_slot, status FROM test_drive_bookings
        WHERE car_model_id = ?
          AND dealership_id = ?
          AND preferred_date = ?
          AND status IN ('CONFIRMED', 'PENDING')
      `).all(car_id, dealer_id, date);

      return jsonResponse({
        success: true,
        busy_slots: busyRows.map((r) => r.time_slot),
      });
    }

    if (path.startsWith('/api/bookings/') && path.endsWith('/status')) {
      const parts = path.split('/');
      const bookingIdentifier = parts[3];
      const body = await readRequestBody(req);
      const { status, admin_passcode } = body;

      if (admin_passcode !== 'admin123' && admin_passcode !== 'bmw2026') {
        return jsonResponse({ success: false, error: 'Unauthorized: Invalid Admin Passcode.' }, 401);
      }

      const validStatuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'REJECTED'];
      const normalizedStatus = status === 'REJECTED' ? 'REJECTED' : status === 'CANCELLED' ? 'CANCELLED' : status;
      if (!validStatuses.includes(status)) {
        return jsonResponse({ success: false, error: 'Invalid status value.' }, 400);
      }

      db.run(`
        UPDATE test_drive_bookings
        SET status = ?
        WHERE id = ? OR booking_code = ?
      `, [normalizedStatus, bookingIdentifier, bookingIdentifier]);

      const updated = db.query('SELECT * FROM test_drive_bookings WHERE id = ? OR booking_code = ?').get(bookingIdentifier, bookingIdentifier);
      if (!updated) {
        return jsonResponse({ success: false, error: 'Booking not found.' }, 404);
      }

      console.log(`[ADMIN APPROVAL] Booking ${updated.booking_code} status updated to: ${status}`);
      return jsonResponse({ success: true, message: `Booking status updated to ${status}`, booking: updated });
    }

    if (path === '/api/bookings' && method === 'GET') {
      const email = url.searchParams.get('email');
      const city = url.searchParams.get('city');
      const status = url.searchParams.get('status');
      const search = url.searchParams.get('search');
      const limit = Math.min(parseInt(url.searchParams.get('limit') || '250', 10), 500);

      let query = 'SELECT * FROM test_drive_bookings WHERE 1=1';
      let params = [];

      if (email) {
        query += ' AND customer_email = ?';
        params.push(email.toLowerCase());
      }
      if (city && city !== 'ALL') {
        query += ' AND (dealership_city LIKE ? OR local_area LIKE ?)';
        params.push(`%${city}%`, `%${city}%`);
      }
      if (status && status !== 'ALL') {
        query += ' AND status = ?';
        params.push(status);
      }
      if (search) {
        query += ' AND (customer_first_name LIKE ? OR customer_last_name LIKE ? OR customer_name LIKE ? OR booking_code LIKE ? OR car_name LIKE ?)';
        const s = `%${search}%`;
        params.push(s, s, s, s, s);
      }

      query += ` ORDER BY id DESC LIMIT ${limit}`;

      const bookings = db.query(query).all(...params);
      return jsonResponse({ success: true, count: bookings.length, data: bookings });
    }

    if (path.startsWith('/api/bookings/') && method === 'GET') {
      const code = path.replace('/api/bookings/', '');
      const booking = db.query('SELECT * FROM test_drive_bookings WHERE booking_code = ?').get(code);
      if (!booking) {
        return jsonResponse({ success: false, error: 'Booking reference not found' }, 404);
      }
      return jsonResponse({ success: true, data: booking });
    }

    if (path === '/api/configurations' && method === 'POST') {
      const body = await readRequestBody(req);
      const {
        model_name,
        paint_name,
        paint_hex,
        paint_family,
        wheel_name,
        wheel_finish,
        wheel_diameter,
        interior_trim,
        power_hp,
        acceleration,
        base_msrp
      } = body;

      if (!paint_name || !wheel_name) {
        return jsonResponse({ success: false, error: 'Paint finish and wheel specifications are required.' }, 400);
      }

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const spec_code = `BMW-SPEC-${randomNum}-M`;

      const insert = db.prepare(`
        INSERT INTO studio_configurations (
          spec_code, model_name, paint_name, paint_hex, paint_family,
          wheel_name, wheel_finish, wheel_diameter, interior_trim,
          power_hp, acceleration, base_msrp
        ) VALUES (
          $spec_code, $model_name, $paint_name, $paint_hex, $paint_family,
          $wheel_name, $wheel_finish, $wheel_diameter, $interior_trim,
          $power_hp, $acceleration, $base_msrp
        )
      `);

      insert.run({
        $spec_code: spec_code,
        $model_name: model_name || 'BMW M4 Competition Coupé',
        $paint_name: paint_name,
        $paint_hex: paint_hex || '#0d4a38',
        $paint_family: paint_family || 'M Performance',
        $wheel_name: wheel_name,
        $wheel_finish: wheel_finish || 'Bicolor Black / Silver',
        $wheel_diameter: wheel_diameter || '20"',
        $interior_trim: interior_trim || 'Merino Black Leather with M Carbon Bucket Seats',
        $power_hp: Number(power_hp) || 503,
        $acceleration: acceleration || '3.4s',
        $base_msrp: base_msrp || '$79,100'
      });

      console.log(`[STUDIO CONFIG] Recorded bespoke configuration ${spec_code} (${paint_name}) in SQLite.`);
      const savedConfig = db.query('SELECT * FROM studio_configurations WHERE spec_code = ?').get(spec_code);

      return jsonResponse({
        success: true,
        message: 'Bespoke Studio configuration saved to atelier database.',
        configuration: savedConfig
      }, 201);
    }

    if (path === '/api/configurations' && method === 'GET') {
      const configs = db.query('SELECT * FROM studio_configurations ORDER BY created_at DESC LIMIT 50').all();
      return jsonResponse({ success: true, count: configs.length, data: configs });
    }

    if (path === '/api/exact-spec-reservations' && method === 'POST') {
      const body = await readRequestBody(req);
      const {
        customer_first_name,
        customer_last_name,
        customer_email,
        customer_phone,
        model_id = 'm4-competition',
        model_name = 'BMW M4 Competition Coupé',
        dealership_id = 'bmw-madurai',
        dealership_name = 'BMW KUN Exclusive Atelier Madurai',
        dealership_city = 'Madurai',
        selected_paint_name,
        configured_paint_name,
        selected_paint_hex,
        configured_paint_hex,
        selected_wheel_name,
        configured_wheels,
        selected_wheel_finish,
        configured_wheel_finish,
        selected_interior,
        configured_interior,
        optional_packages,
        custom_notes,
        estimated_delivery,
        target_delivery_date,
        total_price = '$79,100',
        estimated_price
      } = body;

      if (!customer_first_name || !customer_first_name.trim()) {
        return jsonResponse({ success: false, error: 'First name is required.' }, 400);
      }
      if (!customer_last_name || !customer_last_name.trim()) {
        return jsonResponse({ success: false, error: 'Last name is required.' }, 400);
      }
      if (!customer_email || !/\S+@\S+\.\S+/.test(customer_email)) {
        return jsonResponse({ success: false, error: 'A valid email address is required.' }, 400);
      }
      if (!customer_phone || !customer_phone.trim()) {
        return jsonResponse({ success: false, error: 'Contact phone number is required.' }, 400);
      }

      const effectivePaintName = selected_paint_name || configured_paint_name || 'Isle of Man Green Metallic';
      const effectivePaintHex = selected_paint_hex || configured_paint_hex || '#0d4a38';
      const effectiveWheelName = selected_wheel_name || configured_wheels || '19"/20" M Double-Spoke 826 M';
      const effectiveWheelFinish = selected_wheel_finish || configured_wheel_finish || 'Diamond Cut / Bicolor';
      const effectiveInterior = selected_interior || configured_interior || 'Merino Black Leather with M Carbon Bucket Seats';
      const effectiveDelivery = estimated_delivery || target_delivery_date || '4 to 6 Weeks Atelier Delivery';
      const effectivePrice = total_price || estimated_price || '$79,100';
      const effectivePackages = Array.isArray(optional_packages)
        ? optional_packages.join(', ')
        : (optional_packages || 'Standard M Competition Package');

      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      const reservation_code = `BMW-SPEC-2026-${randomDigits}`;

      const insertStmt = db.prepare(`
        INSERT INTO exact_spec_reservations (
          reservation_code, model_id, model_name, customer_first_name, customer_last_name,
          customer_email, customer_phone, dealership_id, dealership_name, dealership_city,
          selected_paint_name, selected_paint_hex, selected_wheel_name, selected_wheel_finish,
          selected_interior, optional_packages, custom_notes, estimated_delivery, total_price, status
        ) VALUES (
          $code, $model_id, $model_name, $first, $last,
          $email, $phone, $dealer_id, $dealer_name, $dealer_city,
          $paint, $hex, $wheels, $wheel_finish,
          $interior, $packages, $notes, $delivery, $price, 'PENDING'
        )
      `);

      insertStmt.run({
        $code: reservation_code,
        $model_id: model_id,
        $model_name: model_name,
        $first: customer_first_name.trim(),
        $last: customer_last_name.trim(),
        $email: customer_email.trim().toLowerCase(),
        $phone: customer_phone.trim(),
        $dealer_id: dealership_id,
        $dealer_name: dealership_name,
        $dealer_city: dealership_city,
        $paint: effectivePaintName,
        $hex: effectivePaintHex,
        $wheels: effectiveWheelName,
        $wheel_finish: effectiveWheelFinish,
        $interior: effectiveInterior,
        $packages: effectivePackages,
        $notes: custom_notes || '',
        $delivery: effectiveDelivery,
        $price: effectivePrice
      });

      console.log(`[EXACT SPEC RESERVATION] Created reservation ${reservation_code} for ${customer_first_name} ${customer_last_name}`);
      const savedReservation = db.query('SELECT * FROM exact_spec_reservations WHERE reservation_code = ?').get(reservation_code);

      return jsonResponse({
        success: true,
        message: 'Your Custom BMW Specification Request Has Been Submitted Successfully!',
        reservation: savedReservation
      }, 201);
    }

    if (path === '/api/exact-spec-reservations' && method === 'GET') {
      const search = url.searchParams.get('search');
      const status = url.searchParams.get('status');
      let query = 'SELECT * FROM exact_spec_reservations WHERE 1=1';
      let params = [];

      if (status && status !== 'ALL') {
        query += ' AND status = ?';
        params.push(status);
      }
      if (search && search.trim()) {
        const q = `%${search.trim().toLowerCase()}%`;
        query += ' AND (LOWER(customer_first_name) LIKE ? OR LOWER(customer_last_name) LIKE ? OR LOWER(customer_email) LIKE ? OR LOWER(reservation_code) LIKE ? OR LOWER(selected_paint_name) LIKE ?)';
        params.push(q, q, q, q, q);
      }

      query += ' ORDER BY created_at DESC LIMIT 200';
      const rows = db.query(query).all(...params);
      return jsonResponse({ success: true, count: rows.length, data: rows });
    }

    if (path.startsWith('/api/exact-spec-reservations/') && path.endsWith('/status')) {
      const parts = path.split('/');
      const codeOrId = parts[3];
      const body = await readRequestBody(req);
      const { status, admin_passcode } = body;

      if (admin_passcode !== 'admin123' && admin_passcode !== 'bmw2026') {
        return jsonResponse({ success: false, error: 'Unauthorized: Invalid Admin Passcode.' }, 401);
      }

      const validStatuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'REJECTED'];
      if (!validStatuses.includes(status)) {
        return jsonResponse({ success: false, error: 'Invalid status value.' }, 400);
      }

      const normalizedStatus = status === 'REJECTED' ? 'REJECTED' : status === 'CANCELLED' ? 'CANCELLED' : status;

      db.run(`
        UPDATE exact_spec_reservations
        SET status = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? OR reservation_code = ?
      `, [normalizedStatus, codeOrId, codeOrId]);

      const updated = db.query('SELECT * FROM exact_spec_reservations WHERE id = ? OR reservation_code = ?').get(codeOrId, codeOrId);
      if (!updated) {
        return jsonResponse({ success: false, error: 'Reservation record not found.' }, 404);
      }

      console.log(`[EXACT SPEC ADMIN] Updated ${updated.reservation_code} status to: ${normalizedStatus}`);
      return jsonResponse({
        success: true,
        message: `Specification request status updated to ${normalizedStatus}`,
        reservation: updated
      });
    }

    if (path === '/api/newsletter' && method === 'POST') {
      const body = await readRequestBody(req);
      const email = body.email?.trim().toLowerCase();
      const interest_category = body.interest_category || 'All BMW Luxury & M Power';

      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        return jsonResponse({ success: false, error: 'Valid VIP client email required.' }, 400);
      }

      const existing = db.query('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email);
      if (existing) {
        return jsonResponse({
          success: true,
          message: 'Client is already subscribed to the BMW Dispatch.',
          is_existing: true
        });
      }

      db.run('INSERT INTO newsletter_subscribers (email, interest_category) VALUES (?, ?)', [
        email,
        interest_category
      ]);

      console.log(`[NEWSLETTER] New VIP subscriber recorded: ${email}`);
      const savedSubscriber = db.query('SELECT * FROM newsletter_subscribers WHERE email = ?').get(email);

      return jsonResponse({
        success: true,
        message: 'Welcome to the BMW Dispatch. Invitation and telemetry bulletins activated.',
        subscriber: savedSubscriber
      }, 201);
    }

    if (path === '/api/newsletter' && method === 'GET') {
      const subs = db.query('SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC LIMIT 100').all();
      return jsonResponse({ success: true, count: subs.length, data: subs });
    }

    if (path === '/api/auth/register' && method === 'POST') {
      const { name, email, password } = await readRequestBody(req);
      if (!name || !email || !password) {
        return jsonResponse({ success: false, error: 'Name, email, and password required' }, 400);
      }

      const existing = db.query('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
      if (existing) {
        return jsonResponse({ success: false, error: 'User already exists with this email' }, 409);
      }

      db.run('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [
        name.trim(),
        email.trim().toLowerCase(),
        `hash_${password}`,
        'client',
      ]);

      const newUser = db.query('SELECT id, name, email, role, created_at FROM users WHERE email = ?').get(email.toLowerCase());
      return jsonResponse({ success: true, user: newUser }, 201);
    }

    if (path === '/api/auth/login' && method === 'POST') {
      const { email, password } = await readRequestBody(req);
      const user = db.query('SELECT id, name, email, role, created_at, password_hash FROM users WHERE email = ?').get(email?.toLowerCase() || '');

      if (!user || user.password_hash !== `hash_${password}`) {
        return jsonResponse({ success: false, error: 'Invalid email or credentials' }, 401);
      }

      const { password_hash: _unusedPasswordHash, ...safeUser } = user;
      return jsonResponse({ success: true, user: safeUser, token: `bmw_token_${user.id}_${Date.now()}` });
    }

    return jsonResponse({ error: 'Endpoint not found' }, 404);
  } catch (err) {
    console.error('[API SERVER ERROR]', err);
    return jsonResponse({ success: false, error: err.message }, 500);
  }
}

process.on('uncaughtException', (err) => {
  console.error('[SERVER RESILIENCE: UNCAUGHT EXCEPTION CAUGHT]', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[SERVER RESILIENCE: UNHANDLED REJECTION CAUGHT]', reason);
});

const isBunRuntime = typeof Bun !== 'undefined';

if (isBunRuntime) {
  const server = Bun.serve({
    port: PORT,
    fetch(req) {
      return handleRequest(req, new URL(req.url));
    },
  });

  console.log(`[API SERVER] BMW Luxury API Server is running on http://localhost:${server.port}`);
} else {
  const http = await import('node:http');
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const response = await handleRequest(req, url);
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    const body = await response.text();
    res.end(body);
  });

  server.listen(PORT, () => {
    console.log(`[API SERVER] BMW Luxury API Server is running on http://localhost:${PORT}`);
  });
}

