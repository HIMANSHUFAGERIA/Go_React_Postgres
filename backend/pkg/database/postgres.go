package database

import (
	"database/sql"
	"log"
)

func Connect() *sql.DB {
	connStr := "user=postgres password=password dbname=taskflow sslmode=disable"

	db, err := sql.Open("potgres", connStr)

	if err != nil {
		log.Fatal(err)
	}

	err = db.Ping()
	if err != nil {
		log.Fatal(err)
	}
	return db
}
