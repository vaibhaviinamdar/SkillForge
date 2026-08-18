import type { StudentProfile } from '../types/tracker';
import { getInitials, profileShareUrl } from '../utils/helpers';

interface ProfileBannerProps {
  profile: StudentProfile;
  skillCount: number;
  onShare: () => void;
}

export function ProfileBanner({
  profile,
  skillCount,
  onShare,
}: ProfileBannerProps) {
  const initials = getInitials(profile.name);
  const shareUrl = profileShareUrl(profile.slug);

  return (
    <header className="profile-banner glass-card">
      <div className="profile-banner-cover" />
      <div className="profile-banner-content">
        <div className="profile-avatar" aria-hidden="true">
          {profile.avatarUrl ? (
            <img src={profile.avatarUrl} alt={profile.name} />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="profile-info">
          <div className="profile-top-row">
            <div>
              <h1 className="profile-name">{profile.name}</h1>
              <p className="profile-university">{profile.university}</p>
              <p className="profile-degree">{profile.degree}</p>
            </div>
            <button type="button" className="btn-outline" onClick={onShare}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M18 8a3 3 0 1 0-2.83-4H15a3 3 0 0 0 0 6h.17A3 3 0 0 0 18 8ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 3a3 3 0 1 0-.17-6H18a3 3 0 0 0 0 6h-.17A3 3 0 0 0 18 18Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="m8.59 13.51 6.82-3.02M15.41 10.49 8.59 13.51" stroke="currentColor" strokeWidth="2" />
              </svg>
              Share Profile
            </button>
          </div>
          <p className="profile-bio">{profile.bio}</p>
          <div className="profile-stats">
            <span className="stat-pill">
              <strong>{skillCount}</strong> Skills tracked
            </span>
            <span className="stat-pill stat-muted">{shareUrl}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
