import { db } from './db.js';

console.log('\n===============================================================');
console.log('   BMW LUXURY AUTOMOTIVE PLATFORM — SQLITE DATABASE VIEWER');
console.log('===============================================================\n');

try {
  const stats = {
    cars: db.query('SELECT COUNT(*) as c FROM car_models').get()?.c || 0,
    dealers: db.query('SELECT COUNT(*) as c FROM dealerships').get()?.c || 0,
    bookings: db.query('SELECT COUNT(*) as c FROM test_drive_bookings').get()?.c || 0,
    configs: db.query('SELECT COUNT(*) as c FROM studio_configurations').get()?.c || 0,
    subscribers: db.query('SELECT COUNT(*) as c FROM newsletter_subscribers').get()?.c || 0,
    users: db.query('SELECT COUNT(*) as c FROM users').get()?.c || 0,
  };

  console.log(`[DATABASE METRICS]`);
  console.log(` • Car Models in Fleet:           ${stats.cars}`);
  console.log(` • Flagship Ateliers (incl Madurai): ${stats.dealers}`);
  console.log(` • Test Drive Bookings Saved:      ${stats.bookings}`);
  console.log(` • 360 Studio Bespoke Specs:       ${stats.configs}`);
  console.log(` • Newsletter VIP Subscribers:     ${stats.subscribers}`);
  console.log(` • Registered Users:              ${stats.users}\n`);

  console.log('---------------------------------------------------------------');
  console.log(' 1. RECENT TEST DRIVE & DELIVERY BOOKINGS (test_drive_bookings)');
  console.log('---------------------------------------------------------------');

  const bookings = db.query('SELECT * FROM test_drive_bookings ORDER BY created_at DESC LIMIT 10').all();

  if (bookings.length === 0) {
    console.log(' No bookings found yet. Try submitting a booking from the website!');
  } else {
    bookings.forEach((b, i) => {
      console.log(`\n[#${i + 1}] CODE: ${b.booking_code} | STATUS: ${b.status}`);
      console.log(`  Customer:       ${b.customer_first_name} ${b.customer_last_name} (${b.customer_email})`);
      console.log(`  Phone:          ${b.customer_phone}`);
      console.log(`  Vehicle:        ${b.car_name} (ID: ${b.car_model_id})`);
      console.log(`  Destination:    ${b.dealership_name} // CITY: ${b.dealership_city || 'Madurai, Tamil Nadu'}`);
      console.log(`  Appointment:    ${b.preferred_date} @ ${b.time_slot}`);
      console.log(`  Configured Spec: Paint: ${b.configured_paint_name || 'N/A'} (${b.configured_paint_hex || ''}) | Wheels: ${b.configured_wheels || 'N/A'}`);
      console.log(`  Handover Target: ${b.delivery_target_date || 'N/A'} (${b.delivery_type || 'N/A'})`);
      console.log(`  Created At:     ${b.created_at}`);
    });
  }

  console.log('\n---------------------------------------------------------------');
  console.log(' 2. 360 STUDIO BESPOKE SPECIFICATIONS (studio_configurations)');
  console.log('---------------------------------------------------------------');

  const configs = db.query('SELECT * FROM studio_configurations ORDER BY created_at DESC LIMIT 5').all();
  if (configs.length === 0) {
    console.log(' No bespoke configurations saved yet.');
  } else {
    configs.forEach((c, i) => {
      console.log(`\n[#${i + 1}] SPEC: ${c.spec_code} | MODEL: ${c.model_name}`);
      console.log(`  Paint:       ${c.paint_name} (${c.paint_hex}) [${c.paint_family}]`);
      console.log(`  Wheels:      ${c.wheel_name} (${c.wheel_finish})`);
      console.log(`  Interior:    ${c.interior_trim}`);
      console.log(`  Specs:       ${c.power_hp} HP | 0-100: ${c.acceleration} | MSRP: ${c.base_msrp}`);
      console.log(`  Timestamp:   ${c.created_at}`);
    });
  }

  console.log('\n---------------------------------------------------------------');
  console.log(' 3. VIP NEWSLETTER SUBSCRIBERS (newsletter_subscribers)');
  console.log('---------------------------------------------------------------');

  const subs = db.query('SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC LIMIT 5').all();
  if (subs.length === 0) {
    console.log(' No subscribers yet.');
  } else {
    subs.forEach((s, i) => {
      console.log(` [#${i + 1}] ${s.email} | Category: ${s.interest_category} | Subscribed: ${s.subscribed_at}`);
    });
  }

  console.log('\n---------------------------------------------------------------');
  console.log(' 4. ATELIERS & FLAGSHIP DEALERSHIPS (dealerships)');
  console.log('---------------------------------------------------------------');

  const dealers = db.query('SELECT id, name, city, phone FROM dealerships ORDER BY city ASC').all();
  dealers.forEach((d) => {
    const star = d.city.includes('Madurai') ? '⭐ [MADURAI SOUTH INDIA HQ]' : '  ';
    console.log(`${star} ${d.city.padEnd(25)} | ${d.name.padEnd(40)} | ${d.phone}`);
  });

  console.log('\n===============================================================\n');
} catch (err) {
  console.error('Error reading SQLite database:', err);
}
