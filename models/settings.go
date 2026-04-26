package models

import "time"

type Settings struct {
	ID              uint      `gorm:"primaryKey" json:"id"`
	SiteName        string    `gorm:"default:My App" json:"site_name"`
	SiteDescription string    `gorm:"default:Admin Panel" json:"site_description"`
	Theme           string    `gorm:"default:system" json:"theme"`
	Language        string    `gorm:"default:en" json:"language"`
	ItemsPerPage    int       `gorm:"default:20" json:"items_per_page"`
	FooterText      string    `gorm:"default:Powered by Wails" json:"footer_text"`
	CreatedAt       time.Time `json:"created_at"`
	UpdatedAt       time.Time `json:"updated_at"`
}
