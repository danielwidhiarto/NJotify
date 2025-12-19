package service

import (
	"github.com/danielwidhiarto/njotify/data/request"
	"github.com/danielwidhiarto/njotify/data/response"
)

type AlbumService interface {
	Create(request.CreateAlbumRequest) error
	FindAll() []response.AlbumResponse
}
