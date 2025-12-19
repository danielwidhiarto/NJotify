package request

type EditProfilePicture struct {
	Email          string `json:"email"`
	ProfilePicture []byte `json:"profile_picture"`
}
