package repository

import "github.com/danielwidhiarto/njotify/model"

type AlbumRepository interface {
	Save(album model.Album) error
	FindAll() ([]model.Album, error)
}
