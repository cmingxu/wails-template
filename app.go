package main

import (
	"context"

	"wails-template/models"

	"gorm.io/gorm"
)

type App struct {
	ctx context.Context
	db  *gorm.DB
}

func NewApp(db *gorm.DB) *App {
	return &App{db: db}
}

func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *App) GetSettings() (models.Settings, error) {
	var s models.Settings
	result := a.db.First(&s)
	if result.Error != nil {
		return s, result.Error
	}
	return s, nil
}

func (a *App) UpdateSettings(s models.Settings) error {
	s.ID = 1
	return a.db.Save(&s).Error
}
