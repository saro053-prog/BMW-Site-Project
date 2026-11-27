import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbDir = path.resolve(__dirname, 'data');
try {
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
} catch {
  // Directory already exists or protected
}

const dbPath = path.join(dbDir, 'bmw_luxury.sqlite');
console.log(`[DATABASE] Connecting to SQLite at: ${dbPath}`);

function toStatementArgs(params) {
  if (params === undefined || params === null) {
    return [];
  }

  if (Array.isArray(params)) {
    return params;
  }

  if (typeof params === 'object') {
    return [params];
  }

  return [params];
}

function invokeStatement(method, statement, params) {
  const args = toStatementArgs(params);
  if (args.length === 0) {
    return statement[method]();
  }
  return statement[method](...args);
}

function createDatabaseAdapter(rawDb) {
  if (rawDb && typeof rawDb.query === 'function' && typeof rawDb.prepare === 'function' && typeof rawDb.run === 'function') {
    return rawDb;
  }

  const prepareStatement = (sql) => rawDb.prepare(sql);

  return {
    query(sql) {
      const statement = prepareStatement(sql);
      return {
        get(params) {
          return invokeStatement('get', statement, params);
        },
        all(params) {
          return invokeStatement('all', statement, params);
        },
        run(params) {
          return invokeStatement('run', statement, params);
        },
      };
    },
    prepare(sql) {
      const statement = prepareStatement(sql);
      return {
        get(params) {
          return invokeStatement('get', statement, params);
        },
        all(params) {
          return invokeStatement('all', statement, params);
        },
        run(params) {
          return invokeStatement('run', statement, params);
        },
      };
    },
    run(sql, params) {
      if (params === undefined) {
        return rawDb.exec(sql);
      }
      return invokeStatement('run', prepareStatement(sql), params);
    },
    exec(sql) {
      return rawDb.exec(sql);
    },
    transaction(fn) {
      if (typeof rawDb.transaction === 'function') {
        return rawDb.transaction(fn);
      }

      return () => {
        rawDb.exec('BEGIN');
        try {
          const result = fn();
          rawDb.exec('COMMIT');
          return result;
        } catch (error) {
          rawDb.exec('ROLLBACK');
          throw error;
        }
      };
    },
  };
}

const isBunRuntime = typeof Bun !== 'undefined';
const db = isBunRuntime
  ? createDatabaseAdapter(new (await import('bun:sqlite')).Database(dbPath, { create: true }))
  : createDatabaseAdapter(new (await import('node:sqlite')).DatabaseSync(dbPath));

export { db };

db.run('PRAGMA journal_mode = WAL;');
db.run('PRAGMA foreign_keys = ON;');

function ensureColumnExists(table, column, colType) {
  try {
    const tableInfo = db.query(`PRAGMA table_info(${table})`).all();
    const colExists = tableInfo.some((c) => c.name === column);
    if (!colExists) {
      console.log(`[DATABASE MIGRATION] Adding column '${column}' (${colType}) to '${table}'...`);
      db.run(`ALTER TABLE ${table} ADD COLUMN ${column} ${colType};`);
    }
  } catch (err) {
    console.error(`[DATABASE MIGRATION ERROR] ${table}.${column}:`, err.message);
  }
}

export function initDatabase() {
  console.log('[DATABASE] Verifying schema and running migrations...');

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'client',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS car_models (
      id TEXT PRIMARY KEY,
      model_name TEXT NOT NULL,
      model_code TEXT,
      series TEXT NOT NULL,
      category TEXT NOT NULL,
      tagline TEXT,
      price TEXT NOT NULL,
      price_note TEXT,
      powertrain TEXT,
      drivetrain TEXT,
      power_hp INTEGER,
      torque_nm INTEGER,
      acceleration TEXT,
      top_speed TEXT,
      is_electric INTEGER DEFAULT 0,
      is_m INTEGER DEFAULT 0,
      badge TEXT,
      hero_image TEXT,
      interior_image TEXT,
      features_json TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS dealerships (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      type TEXT,
      hours TEXT,
      image TEXT,
      features_json TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS test_drive_bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_code TEXT UNIQUE NOT NULL,
      car_model_id TEXT NOT NULL,
      car_name TEXT NOT NULL,
      dealership_id TEXT NOT NULL,
      dealership_name TEXT NOT NULL,
      dealership_city TEXT,
      customer_first_name TEXT NOT NULL,
      customer_last_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      preferred_date TEXT NOT NULL,
      time_slot TEXT NOT NULL,
      has_license INTEGER DEFAULT 1,
      status TEXT DEFAULT 'PENDING',
      configured_paint_name TEXT,
      configured_paint_hex TEXT,
      configured_wheels TEXT,
      configured_interior TEXT,
      delivery_target_date TEXT,
      delivery_type TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  ensureColumnExists('test_drive_bookings', 'dealership_city', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'configured_paint_name', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'configured_paint_hex', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'configured_wheels', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'configured_interior', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'delivery_target_date', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'delivery_type', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'customer_name', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'gender', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'local_area', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'vehicle_variant', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'confirmation_status', 'TEXT DEFAULT "CONFIRMED"');
  ensureColumnExists('test_drive_bookings', 'fulfilment_status', 'TEXT DEFAULT "PENDING"');
  ensureColumnExists('test_drive_bookings', 'assigned_executive', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'test_vehicle_reg', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'completion_date', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'customer_feedback', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'interest_level', 'TEXT DEFAULT "HIGH"');
  ensureColumnExists('test_drive_bookings', 'followup_status', 'TEXT DEFAULT "SCHEDULED"');
  ensureColumnExists('test_drive_bookings', 'updated_at', 'TEXT');
  ensureColumnExists('test_drive_bookings', 'is_synthetic', 'INTEGER DEFAULT 0');

  try {
    db.run('CREATE INDEX IF NOT EXISTS idx_td_status ON test_drive_bookings(status);');
    db.run('CREATE INDEX IF NOT EXISTS idx_td_city ON test_drive_bookings(dealership_city);');
    db.run('CREATE INDEX IF NOT EXISTS idx_td_date ON test_drive_bookings(preferred_date);');
    db.run('CREATE INDEX IF NOT EXISTS idx_td_synthetic ON test_drive_bookings(is_synthetic);');
  } catch (err) {
    console.error('[DB INDEXES]', err.message);
  }

  try {
    db.run(`
      UPDATE test_drive_bookings
      SET dealership_city = (
        SELECT city FROM dealerships WHERE dealerships.id = test_drive_bookings.dealership_id
      )
      WHERE dealership_city IS NULL OR dealership_city = '';
    `);
  } catch (err) {
    console.error('[DB CITY SYNC]', err.message);
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS studio_configurations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      spec_code TEXT UNIQUE NOT NULL,
      model_name TEXT NOT NULL,
      paint_name TEXT NOT NULL,
      paint_hex TEXT NOT NULL,
      paint_family TEXT,
      wheel_name TEXT NOT NULL,
      wheel_finish TEXT,
      wheel_diameter TEXT,
      interior_trim TEXT,
      power_hp INTEGER,
      acceleration TEXT,
      base_msrp TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      interest_category TEXT DEFAULT 'All BMW Luxury & M Power',
      subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS exact_spec_reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reservation_code TEXT UNIQUE NOT NULL,
      model_id TEXT NOT NULL,
      model_name TEXT NOT NULL,
      customer_first_name TEXT NOT NULL,
      customer_last_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      dealership_id TEXT,
      dealership_name TEXT,
      dealership_city TEXT,
      selected_paint_name TEXT NOT NULL,
      selected_paint_hex TEXT NOT NULL,
      selected_wheel_name TEXT NOT NULL,
      selected_wheel_finish TEXT,
      selected_interior TEXT NOT NULL,
      optional_packages TEXT,
      custom_notes TEXT,
      estimated_delivery TEXT,
      total_price TEXT NOT NULL,
      status TEXT DEFAULT 'PENDING',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME
    );
  `);

  try {
    db.run('CREATE INDEX IF NOT EXISTS idx_spec_code ON exact_spec_reservations(reservation_code);');
    db.run('CREATE INDEX IF NOT EXISTS idx_spec_status ON exact_spec_reservations(status);');
    db.run('CREATE INDEX IF NOT EXISTS idx_spec_city ON exact_spec_reservations(dealership_city);');
  } catch (err) {
    console.error('[DB EXACT SPEC INDEXES]', err.message);
  }

  try {
    const existingSpecs = db.query('SELECT COUNT(*) as count FROM exact_spec_reservations').get();
    if (existingSpecs && existingSpecs.count === 0) {
      console.log('[DATABASE SEED] Seeding initial exact specification reservations...');
      const sampleSpecs = [
        {
          code: 'BMW-SPEC-2026-8812',
          model_id: 'm4-competition',
          model_name: 'BMW M4 Competition Coupé',
          first: 'Karthik',
          last: 'Selvan',
          email: 'karthik.selvan@autolux.in',
          phone: '+91 98421 77650',
          dealer_id: 'bmw-madurai',
          dealer_name: 'BMW KUN Exclusive Atelier Madurai',
          dealer_city: 'Madurai',
          paint: 'Isle of Man Green Metallic',
          hex: '#0d4a38',
          wheels: '19"/20" M Double-Spoke 826 M Bicolor',
          wheel_finish: 'Jet Black / Diamond Turned',
          interior: 'Merino Black Leather with M Carbon Bucket Seats',
          packages: 'M Carbon Exterior Package, M Driver Package (290 km/h)',
          notes: 'Special request: Ceramic coating applied before Atelier delivery.',
          delivery: '2026-12-15',
          price: '$83,600',
          status: 'PENDING'
        },
        {
          code: 'BMW-SPEC-2026-9430',
          model_id: 'm4-competition',
          model_name: 'BMW M4 Competition Coupé',
          first: 'Ananya',
          last: 'Sundaram',
          email: 'ananya.sundaram@chennailux.com',
          phone: '+91 98840 22391',
          dealer_id: 'bmw-chennai',
          dealer_name: 'BMW KUN Exclusive Atelier Chennai',
          dealer_city: 'Chennai',
          paint: 'Frozen Brilliant White Metallic',
          hex: '#f5f7fa',
          wheels: '20"/21" M Performance Forged Cross-Spoke 1000 M',
          wheel_finish: 'Gold Bronze Matt',
          interior: 'Yas Marina Blue / Black Extended Merino Leather',
          packages: 'M Carbon Ceramic Brakes, Bowers & Wilkins Diamond 4D Surround',
          notes: 'Request handover ceremony at Chennai Atelier showroom.',
          delivery: '2026-12-22',
          price: '$88,900',
          status: 'CONFIRMED'
        },
        {
          code: 'BMW-SPEC-2026-6105',
          model_id: 'm4-competition',
          model_name: 'BMW M4 Competition Coupé',
          first: 'Vikramaditya',
          last: 'Rao',
          email: 'vikram.rao@motorsport.in',
          phone: '+91 97900 81820',
          dealer_id: 'bmw-coimbatore',
          dealer_name: 'BMW KUN Exclusive Atelier Coimbatore',
          dealer_city: 'Coimbatore',
          paint: 'Sao Paulo Yellow Uni',
          hex: '#d4e157',
          wheels: '19"/20" M Star-Spoke 825 M Bicolor',
          wheel_finish: 'Orbit Grey Matt',
          interior: 'Kyalami Orange / Black Full Merino Leather',
          packages: 'M Drive Professional, Carbon Fibre Interior Trim',
          notes: 'Customer requested telemetry configuration for Kari Motor Speedway track days.',
          delivery: '2026-12-28',
          price: '$85,200',
          status: 'PENDING'
        }
      ];

      const insertSpec = db.prepare(`
        INSERT INTO exact_spec_reservations (
          reservation_code, model_id, model_name, customer_first_name, customer_last_name,
          customer_email, customer_phone, dealership_id, dealership_name, dealership_city,
          selected_paint_name, selected_paint_hex, selected_wheel_name, selected_wheel_finish,
          selected_interior, optional_packages, custom_notes, estimated_delivery, total_price, status
        ) VALUES (
          $code, $model_id, $model_name, $first, $last,
          $email, $phone, $dealer_id, $dealer_name, $dealer_city,
          $paint, $hex, $wheels, $wheel_finish,
          $interior, $packages, $notes, $delivery, $price, $status
        )
      `);

      for (const s of sampleSpecs) {
        insertSpec.run({
          $code: s.code,
          $model_id: s.model_id,
          $model_name: s.model_name,
          $first: s.first,
          $last: s.last,
          $email: s.email,
          $phone: s.phone,
          $dealer_id: s.dealer_id,
          $dealer_name: s.dealer_name,
          $dealer_city: s.dealer_city,
          $paint: s.paint,
          $hex: s.hex,
          $wheels: s.wheels,
          $wheel_finish: s.wheel_finish,
          $interior: s.interior,
          $packages: s.packages,
          $notes: s.notes,
          $delivery: s.delivery,
          $price: s.price,
          $status: s.status
        });
      }
      console.log('[DATABASE SEED] Seeded 3 exact specification reservations.');
    }
  } catch (err) {
    console.error('[DB SEED EXACT SPECS]', err.message);
  }

  console.log('[DATABASE] Schema verified and all tables/columns active.');
}

export function seedDatabase(vehicles, dealers) {
  if (vehicles && vehicles.length > 0) {
    const insertOrUpdateCar = db.prepare(`
      INSERT INTO car_models (
        id, model_name, model_code, series, category, tagline, price, price_note,
        powertrain, drivetrain, power_hp, torque_nm, acceleration, top_speed,
        is_electric, is_m, badge, hero_image, interior_image, features_json
      ) VALUES (
        $id, $model_name, $model_code, $series, $category, $tagline, $price, $price_note,
        $powertrain, $drivetrain, $power_hp, $torque_nm, $acceleration, $top_speed,
        $is_electric, $is_m, $badge, $hero_image, $interior_image, $features_json
      )
      ON CONFLICT(id) DO UPDATE SET
        model_name = excluded.model_name,
        model_code = excluded.model_code,
        series = excluded.series,
        category = excluded.category,
        tagline = excluded.tagline,
        price = excluded.price,
        price_note = excluded.price_note,
        powertrain = excluded.powertrain,
        drivetrain = excluded.drivetrain,
        power_hp = excluded.power_hp,
        torque_nm = excluded.torque_nm,
        acceleration = excluded.acceleration,
        top_speed = excluded.top_speed,
        is_electric = excluded.is_electric,
        is_m = excluded.is_m,
        badge = excluded.badge,
        hero_image = excluded.hero_image,
        interior_image = excluded.interior_image,
        features_json = excluded.features_json
    `);

    db.transaction(() => {
      for (const v of vehicles) {
        insertOrUpdateCar.run({
          $id: v.id,
          $model_name: v.name,
          $model_code: v.modelCode || '',
          $series: v.series,
          $category: v.category,
          $tagline: v.tagline || '',
          $price: v.price,
          $price_note: v.priceNote || 'Starting MSRP',
          $powertrain: v.powertrain || '',
          $drivetrain: v.drivetrain || '',
          $power_hp: v.powerHp || 0,
          $torque_nm: v.torqueNm || 0,
          $acceleration: v.acceleration || '',
          $top_speed: v.topSpeed || '',
          $is_electric: v.isElectric ? 1 : 0,
          $is_m: v.isM ? 1 : 0,
          $badge: v.badge || '',
          $hero_image: v.heroImage || '',
          $interior_image: v.interiorImage || '',
          $features_json: JSON.stringify(v.features || [])
        });
      }
    })();
    const updatedCount = db.query('SELECT COUNT(*) as count FROM car_models').get().count;
    console.log(`[DATABASE] Verified ${updatedCount} vehicles in SQLite car_models table.`);
  }

  if (dealers && dealers.length > 0) {
    const insertOrReplaceDealer = db.prepare(`
      INSERT INTO dealerships (
        id, name, city, address, phone, email, type, hours, image, features_json
      ) VALUES (
        $id, $name, $city, $address, $phone, $email, $type, $hours, $image, $features_json
      )
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        city = excluded.city,
        address = excluded.address,
        phone = excluded.phone,
        email = excluded.email,
        type = excluded.type,
        hours = excluded.hours,
        image = excluded.image,
        features_json = excluded.features_json
    `);

    db.transaction(() => {
      for (const d of dealers) {
        insertOrReplaceDealer.run({
          $id: d.id,
          $name: d.name,
          $city: d.city,
          $address: d.address,
          $phone: d.phone || '',
          $email: d.email || '',
          $type: d.type || 'Flagship Atelier',
          $hours: d.hours || '',
          $image: d.image || '',
          $features_json: JSON.stringify(d.features || [])
        });
      }
    })();
    console.log(`[DATABASE] Verified ${dealers.length} dealerships (including Madurai Flagship Atelier).`);
  }

  const specCount = db.query('SELECT COUNT(*) as count FROM studio_configurations').get().count;
  if (specCount === 0) {
    db.run(`
      INSERT INTO studio_configurations (
        spec_code, model_name, paint_name, paint_hex, paint_family,
        wheel_name, wheel_finish, wheel_diameter, interior_trim, power_hp, acceleration, base_msrp
      ) VALUES (
        'BMW-SPEC-7193-M',
        'BMW M4 Competition Coupé',
        'Isle of Man Green Metallic',
        '#0d4a38',
        'BMW M Exclusive',
        '19"/20" M Double-Spoke 826 M',
        'Bicolor Black / Silver',
        '20"',
        'Merino Black Leather with M Carbon Bucket Seats',
        503,
        '3.4s',
        '$79,100'
      )
    `);
    console.log('[DATABASE] Seeded initial sample bespoke configuration.');
  }

  const subCount = db.query('SELECT COUNT(*) as count FROM newsletter_subscribers').get().count;
  if (subCount === 0) {
    db.run(`
      INSERT INTO newsletter_subscribers (email, interest_category)
      VALUES ('client.madurai@bmw-luxury.in', 'M Performance & Flagship Atelier')
    `);
    console.log('[DATABASE] Seeded initial atelier newsletter subscriber.');
  }

  const maduraiBookingCount = db.query("SELECT COUNT(*) as count FROM test_drive_bookings WHERE dealership_city LIKE '%Madurai%' OR dealership_name LIKE '%Madurai%'").get().count;
  if (maduraiBookingCount === 0) {
    db.run(`
      INSERT INTO test_drive_bookings (
        booking_code, car_model_id, car_name, dealership_id, dealership_name, dealership_city,
        customer_first_name, customer_last_name, customer_email, customer_phone,
        preferred_date, time_slot, has_license, status,
        configured_paint_name, configured_paint_hex, configured_wheels, configured_interior,
        delivery_target_date, delivery_type, notes
      ) VALUES (
        'BMW-TD-9850-M', 'bmw-m4-coupe', 'BMW M4 Competition Coupé', 'bmw-madurai-atelier',
        'BMW KUN Exclusive Flagship Madurai', 'Madurai, Tamil Nadu',
        'Muthu', 'Saravanan', 'saravanan.madurai@vip-client.in', '+91 98421 55678',
        '2026-11-12', '14:00 - 15:30 (Afternoon Drive)', 1, 'CONFIRMED',
        'Isle of Man Green Metallic', '#0d4a38', '19"/20" M Double-Spoke 826 M',
        'Merino Black Leather with M Carbon Bucket Seats', '2026-11-28',
        'Express Atelier Handover (2-3 Weeks)', 'VIP Atelier Handover at Kappalur Ring Road Madurai'
      )
    `);
    console.log('[DATABASE] Seeded flagship Madurai test drive & delivery reservation.');
  }

  const userCount = db.query('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount === 0) {
    db.run(`
      INSERT INTO users (name, email, password_hash, role)
      VALUES ('BMW Chief Concierge', 'concierge@bmw-luxury.com', 'admin_hash_protected', 'admin')
    `);
    console.log('[DATABASE] Created default administrator user.');
  }
}

