package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/cors"
)

type component struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Status      string `json:"status"`
	URL         string `json:"url,omitempty"`
}

func main() {
	frontendOrigin := envOr("FRONTEND_ORIGIN", "http://localhost:3000")
	router := chi.NewRouter()
	router.Use(cors.Handler(cors.Options{
		AllowedOrigins: []string{frontendOrigin},
		AllowedMethods: []string{"GET", "OPTIONS"},
		AllowedHeaders: []string{"Accept", "Content-Type"},
		MaxAge:         300,
	}))
	router.Get("/health", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	router.Get("/api/v1/components", listComponents)

	port := envOr("PORT", "8080")
	log.Printf("bikinevents.com API listening on :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, router))
}

func listComponents(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string][]component{
		"components": {
			{
				Name:        "Website event",
				Description: "Platform utama yang direncanakan untuk menyusun website acara.",
				Status:      "planned",
			},
			{
				Name:        "Waktunya",
				Description: "Countdown mandiri yang bisa dibagikan atau dipasang di website lain.",
				Status:      "available",
				URL:         "https://waktunya.bikinevents.com",
			},
			{
				Name:        "RSVP dan daftar tamu",
				Description: "Komponen rencana untuk mengumpulkan konfirmasi kehadiran.",
				Status:      "planned",
			},
		},
	})
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		log.Printf("write JSON response: %v", err)
	}
}

func envOr(key, fallback string) string {
	value := strings.TrimSpace(os.Getenv(key))
	if value == "" {
		return fallback
	}
	return value
}
