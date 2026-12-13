/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
  pgm.createTable('jobs', {
    id: {
      type: 'uuid',
      primaryKey: true,
      notNull: true,
      default: pgm.func('gen_random_uuid()'),
    },
    company_id: {
      type: 'uuid',
      notNull: true,
      references: 'companies(id)',
    },
    category_id: {
      type: 'uuid',
      notNull: true,
      references: 'categories(id)',
    },
    title: {
      type: 'varchar(255)',
      notNull: true,
    },
    description: {
      type: 'text',
      notNull: true,
    },
    job_type: {
      type: 'varchar(50)',
      notNull: true,
    },
    experience_level: {
      type: 'varchar(50)',
      notNull: true,
    },
    location_type: {
      type: 'varchar(50)',
      notNull: true,
    },
    location_city: {
      type: 'varchar(255)',
      notNull: true,
    },
    salary_min: {
      type: 'integer',
      notNull: true,
    },
    salary_max: {
      type: 'integer',
      notNull: true,
    },
    is_salary_visible: {
      type: 'boolean',
      notNull: true,
    },
    status: {
      type: 'varchar(50)',
      notNull: true,
    },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP'),
    },
    updated_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP'),
    },
  });
};

export const down = (pgm) => {
  pgm.dropTable('jobs');
};