package model

// CREATE TABLE IF NOT EXISTS history(id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT NOT NULL, project_id INT UNSIGNED NOT NULL, model VARCHAR(255) NOT NULL, prefix VARCHAR(255) NOT NULL, prompt VARCHAR(255) NOT NULL, suffix VARCHAR(255) NOT NULL, search VARCHAR(255) NOT NULL, country VARCHAR(255) NOT NULL, city VARCHAR(255) NOT NULL, region VARCHAR(255) NOT NULL, owner_id INT UNSIGNED NOT NULL, date DATETIME, answer TEXT);
final case class history(id: Long, project_id: Long, model: String, prefix: String, prompt: String, suffix: String, search: String, country: String, city: String, region: String, owner_id: Long, date: String, answer: String)
