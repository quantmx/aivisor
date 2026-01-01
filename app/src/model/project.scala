package model

// CREATE TABLE IF NOT EXISTS project(id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT NOT NULL, description VARCHAR(255), domain VARCHAR(255) NOT NULL, owner_id INT UNSIGNED NOT NULL, start_date DATETIME NOT NULL);
final case class project(id: Long, description: String, domain: String, owner_id: Long, start_date: String)
