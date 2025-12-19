import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotificationSettings.css';

type NotificationType = 'email' | 'push';
type NotificationCategory = 'music' | 'podcasts' | 'followers';

interface Notifications {
  music: { email: boolean; push: boolean };
  podcasts: { email: boolean; push: boolean };
  followers: { email: boolean; push: boolean };
}

const NotificationSettings: React.FC = () => {
  const [notifications, setNotifications] = useState<Notifications>({
    music: { email: false, push: true },
    podcasts: { email: false, push: false },
    followers: { email: false, push: false },
  });

  const navigate = useNavigate();

  const handleCheckboxChange = (category: NotificationCategory, type: NotificationType) => {
    setNotifications(prev => ({
      ...prev,
      [category]: { ...prev[category], [type]: !prev[category][type] },
    }));
  };

  const handleSave = () => {
    // Save settings logic here
    console.log('Saved settings:', notifications);
  };

  const handleCancel = () => {
    navigate('/settings');
  };

  return (
    <div className="notification-settings">
      <h2>Notification Settings</h2>
      <p>Pick the notifications you want to get via push or email. These preferences only apply to push and email.</p>
      
      <div className="setting">
        <div>Music & Artist Recommendations</div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={notifications.music.email}
              onChange={() => handleCheckboxChange('music', 'email')}
            />
            Email
          </label>
          <label>
            <input
              type="checkbox"
              checked={notifications.music.push}
              onChange={() => handleCheckboxChange('music', 'push')}
            />
            Push
          </label>
        </div>
      </div>

      <div className="setting">
        <div>Podcasts Recommendations</div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={notifications.podcasts.email}
              onChange={() => handleCheckboxChange('podcasts', 'email')}
            />
            Email
          </label>
          <label>
            <input
              type="checkbox"
              checked={notifications.podcasts.push}
              onChange={() => handleCheckboxChange('podcasts', 'push')}
            />
            Push
          </label>
        </div>
      </div>

      <div className="setting">
        <div>Followers</div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={notifications.followers.email}
              onChange={() => handleCheckboxChange('followers', 'email')}
            />
            Email
          </label>
          <label>
            <input
              type="checkbox"
              checked={notifications.followers.push}
              onChange={() => handleCheckboxChange('followers', 'push')}
            />
            Push
          </label>
        </div>
      </div>

      <div className="buttons">
        <button onClick={handleSave} className="save-button">Save</button>
        <button onClick={handleCancel} className="cancel-button">Cancel</button>
      </div>
    </div>
  );
};

export default NotificationSettings;