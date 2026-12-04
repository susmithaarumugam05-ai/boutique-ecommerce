
import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
    const [profile, setProfile] = useState({
        name: "",
        email: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const token = localStorage.getItem("access_token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(
                    "http://127.0.0.1:5000/auth/profile",
                    { headers }
                );

                setProfile({
                    name: response.data.name,
                    email: response.data.email
                });
            } catch (error) {
                setMessage("Unable to load profile.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setMessage("");
        setUpdating(true);

        try {
            const response = await axios.put(
                "http://127.0.0.1:5000/auth/profile",
                profile,
                { headers }
            );

            setMessage(
                response.data.message ||
                "Profile updated successfully."
            );
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                "Unable to update profile."
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-loading">
                <p>Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="premium-profile-page">
            <div className="premium-profile-card">

                <div className="profile-heading">
                    <p className="profile-brand">ELEGANCE</p>
                    <h1>My Account</h1>
                    <p>Manage your personal information</p>
                </div>

                <form onSubmit={handleUpdate}>

                    <div className="profile-form-group">
                        <label htmlFor="profile-name">
                            FULL NAME
                        </label>

                        <input
                            id="profile-name"
                            type="text"
                            value={profile.name}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    name: e.target.value
                                })
                            }
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="profile-email">
                            EMAIL ADDRESS
                        </label>

                        <input
                            id="profile-email"
                            type="email"
                            value={profile.email}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    email: e.target.value
                                })
                            }
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    {message && (
                        <p className="profile-message">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="profile-update-button"
                        disabled={updating}
                    >
                        {updating ? "SAVING..." : "SAVE CHANGES"}
                    </button>

                </form>

                <p className="profile-note">
                    Your personal information is kept secure.
                </p>

            </div>
        </div>
    );
}

export default Profile;
