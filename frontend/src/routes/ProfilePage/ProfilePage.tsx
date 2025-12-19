import { useEffect, useState } from "react";
import "./ProfilePage.css";
import ImagePickerModal from "../../components/ImagePickerModal/ImagePickerModal";
import fallbackImage from "../../assets/profile.png"; // Ensure this path is correct

function ProfilePage() {
  const [username, setUsername] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [profilePic, setProfilePic] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = localStorage.getItem("user");
        if (!user) {
          console.error("User not found in localStorage");
          return;
        }

        const userObj = JSON.parse(user);
        console.log("Parsed user object from localStorage:", userObj);

        if (!userObj.data || !userObj.data.email) {
          console.error("Email not found in user object");
          return;
        }

        const email = userObj.data.email;
        const response = await fetch(
          `http://localhost:8080/find_user?email=${encodeURIComponent(email)}`,
          { credentials: "include" }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("User data from backend:", data);

        if (data.data) {
          setUsername(data.data.username || "-");
          if (
            data.data.profile_picture &&
            typeof data.data.profile_picture === "string" &&
            isValidBase64(data.data.profile_picture)
          ) {
            console.log(
              "Valid base64 string for profile picture:",
              data.data.profile_picture
            );
            setProfilePic(
              `data:image/jpeg;base64,${data.data.profile_picture}`
            );
          } else {
            console.log("Invalid or missing base64 string for profile picture");
            setProfilePic(null);
          }
        } else {
          console.warn("Result data is empty or not an array", data.data);
        }
      } catch (error) {
        console.error("There was an error fetching the user data!", error);
      }
    };

    fetchUserData();
  }, []);

  const isValidBase64 = (str: string) => {
    try {
      const decoded = atob(str);
      return btoa(decoded) === str || btoa(decoded).replace(/=*$/, "") === str.replace(/=*$/, "");
    } catch (err) {
      return false;
    }
  };  

  const handleProfilePicClick = () => {
    setIsModalOpen(true);
  };

  const handleImageSelect = (image: string) => {
    setProfilePic(image);
    setIsModalOpen(false);
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    const target = e.currentTarget as HTMLImageElement;
    if (target.src !== fallbackImage) {
      target.src = fallbackImage;
    }
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <img
          src={profilePic || fallbackImage}
          alt="profile"
          className="profile-pic"
          onClick={handleProfilePicClick}
          onError={handleImageError}
        />
        <h1>{username || "-"}</h1>
      </header>
      <section className="public-playlists">
        <h2>Public Playlists</h2>
        <div className="playlist-grid">{/* Add playlist items here */}</div>
      </section>
      <section className="follow-info">
        <div className="following">
          <h2>Following</h2>
          {/* Add following items here */}
        </div>
        <div className="followers">
          <h2>Followers</h2>
          {/* Add followers items here */}
        </div>
        <div className="mutual-following">
          <h2>Mutual Following</h2>
          {/* Add mutual following items here */}
        </div>
      </section>
      {isModalOpen && (
        <ImagePickerModal
          onClose={() => setIsModalOpen(false)}
          onImageSelect={handleImageSelect}
        />
      )}
    </div>
  );
}

export default ProfilePage;
