/**
 * PM2 configuration for a single self-hosted Next.js production instance.
 * Install this file at /var/www/webcrafting/ecosystem.config.cjs.
 */
module.exports = {
  apps: [
    {
      name: "webcrafting",
      cwd: "/var/www/webcrafting/current",
      script: "node_modules/next/dist/bin/next",
      args: "start --hostname 127.0.0.1 --port 3000",
      interpreter: "node",
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      watch: false,
      env_production: {
        NODE_ENV: "production",
        HOSTNAME: "127.0.0.1",
        PORT: "3000",
      },
      out_file: "/var/log/webcrafting/app-out.log",
      error_file: "/var/log/webcrafting/app-error.log",
      merge_logs: true,
      time: true,
    },
  ],
};
