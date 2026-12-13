
/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
  // Lokasi kota boleh kosong
  pgm.alterColumn('jobs', 'location_city', {
    notNull: false,
  });

  // Rentang gaji boleh kosong
  pgm.alterColumn('jobs', 'salary_min', {
    notNull: false,
  });

  pgm.alterColumn('jobs', 'salary_max', {
    notNull: false,
  });

  // Default visibilitas gaji adalah false
  pgm.alterColumn('jobs', 'is_salary_visible', {
    default: false,
  });
};

export const down = (pgm) => {
  pgm.alterColumn('jobs', 'location_city', {
    notNull: true,
  });

  pgm.alterColumn('jobs', 'salary_min', {
    notNull: true,
  });

  pgm.alterColumn('jobs', 'salary_max', {
    notNull: true,
  });

  pgm.alterColumn('jobs', 'is_salary_visible', {
    default: null,
  });
};
