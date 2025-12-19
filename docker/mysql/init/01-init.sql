-- Initialize database with proper character set and collation
ALTER DATABASE learning_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Grant all privileges to the application user
GRANT ALL PRIVILEGES ON learning_app.* TO 'learning_user'@'%';
FLUSH PRIVILEGES;
