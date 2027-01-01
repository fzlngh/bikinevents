package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestListComponents(t *testing.T) {
	request := httptest.NewRequest(http.MethodGet, "/api/v1/components", nil)
	response := httptest.NewRecorder()

	listComponents(response, request)

	if response.Code != http.StatusOK {
		t.Fatalf("status = %d, want %d", response.Code, http.StatusOK)
	}
	if got := response.Header().Get("Content-Type"); got != "application/json; charset=utf-8" {
		t.Fatalf("Content-Type = %q", got)
	}
	var body struct {
		Components []component `json:"components"`
	}
	if err := json.NewDecoder(response.Body).Decode(&body); err != nil {
		t.Fatalf("decode response: %v", err)
	}
	if len(body.Components) != 3 {
		t.Fatalf("got %d components, want 3", len(body.Components))
	}
	if body.Components[1].Status != "available" || body.Components[1].URL != "https://waktunya.bikinevents.com" {
		t.Fatalf("unexpected Waktunya component: %+v", body.Components[1])
	}
}

func TestEnvOr(t *testing.T) {
	t.Setenv("BIKINEVENT_TEST_VALUE", " configured ")
	if got := envOr("BIKINEVENT_TEST_VALUE", "fallback"); got != "configured" {
		t.Fatalf("envOr() = %q, want configured", got)
	}
	if got := envOr("BIKINEVENT_TEST_MISSING", "fallback"); got != "fallback" {
		t.Fatalf("envOr() = %q, want fallback", got)
	}
}
