export const up = (pgm) => {
  pgm.addColumn('companies', {
    owner_id: { type: 'uuid', notNull: false, references: 'users(id)', onDelete: 'SET NULL' },
  });
  pgm.sql(`DELETE FROM applications a USING applications b
    WHERE a.user_id=b.user_id AND a.job_id=b.job_id AND a.id>b.id`);
  pgm.addConstraint('applications', 'applications_user_job_unique', {
    unique: ['user_id', 'job_id'],
  });
};
export const down = (pgm) => {
  pgm.dropConstraint('applications', 'applications_user_job_unique');
  pgm.dropColumn('companies', 'owner_id');
};
