package main

import "fmt"

type Badge struct {
	Title  string
	Points int
}

func (b Badge) Label() string {
	return fmt.Sprintf("%s [%d]", b.Title, b.Points)
}

func main() {
	badge := Badge{Title: "Orbit", Points: 8}
	fmt.Println(badge.Label())
}
