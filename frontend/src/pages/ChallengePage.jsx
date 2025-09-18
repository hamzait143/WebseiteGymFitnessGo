import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import styles from "../styles/challengePage.module.css";
import { AuthContext } from "../context/AuthContext";

const ChallengePage = () => {
  const [challenges, setChallenges] = useState([]);
  const { user } = useContext(AuthContext);
  const [joining, setJoining] = useState(null);
  const [progressing, setProgressing] = useState(null);



  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const res = await axios.get("http://localhost:10064/api/challenges");
      setChallenges(res.data);
    } catch (err) {
      console.error("Fehler beim Laden der Challenges:", err);
    }
  };

  const handleJoin = async (challengeId) => {
    if (!user || !user.token) {
      alert("Bitte einloggen, um der Challenge beizutreten.");
      return;
    }

    try {
      setJoining(challengeId);
      await axios.post(
        `http://localhost:10064/api/challenges/${challengeId}/join`,
        {},
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
      alert("Du bist der Challenge beigetreten!");
      fetchChallenges();
    } catch (err) {
      console.error("Fehler beim Beitreten der Challenge:", err);
      alert(
        err.response?.data?.error || "Beitritt zur Challenge fehlgeschlagen."
      );
    } finally {
      setJoining(null);
    }
  };

const handleUpdateProgress = async (id) => {
  console.log("⬆️ Fortschritt wird gemeldet für Challenge ID:", id); // ← log einbauen

  try {
    setProgressing(id);

    const res = await axios.post(
      `http://localhost:10064/api/challenges/${id}/progress`,
      {
        update: "1 day completed", 
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    console.log("✅ Fortschritt erfolgreich gemeldet:", res.data); // ← Erfolg loggen
    alert("Fortschritt aktualisiert!");
  } catch (err) {
    console.error("❌ Fehler beim Fortschritt melden:", err); // ← Fehler anzeigen
    alert("Fehler beim Aktualisieren");
  } finally {
    setProgressing(null);
  }
};


return (
  <div className={styles.pageContainer}>
    <h1 className={styles.pageTitle}>Aktuelle Challenges</h1>

    {challenges.length === 0 ? (
      <p>Es sind derzeit keine Challenges verfügbar.</p>
    ) : (
     challenges.map((ch) => {
  const userId = user?._id || user?.id;
  const isJoined = ch.participants?.some((p) => p._id?.toString() === userId?.toString());
  const userProgress = ch.progress?.filter(p => p.user?._id?.toString() === userId?.toString())?.at(-1);


        return (
          <div key={ch._id} className={styles.challengeCard}>
            <h3>{ch.title}</h3>
            <p>{ch.description}</p>

            {ch.startDate && ch.endDate ? (
              <small>
                Von {new Date(ch.startDate).toLocaleDateString()} bis{" "}
                {new Date(ch.endDate).toLocaleDateString()}
              </small>
            ) : (
              <small>Kein Zeitraum angegeben</small>
            )}

            {ch.createdBy?.username && (
              <p className={styles.creator}>
                Ersteller: <strong>{ch.createdBy.username}</strong>
              </p>
            )}

            {ch.participants && (
              <p className={styles.participantCount}>
                Teilnehmer: <strong>{ch.participants.length}</strong>
              </p>
            )}

            {/* Show user's latest progress if exists */}
            {userProgress && (
              <div className={styles.progressSingle}>
                ✅ <strong>{user.username}</strong>: {userProgress.update} (
                {new Date(userProgress.date).toLocaleDateString()})
              </div>
            )}

            {isJoined ? (
              <>
                <p className={styles.joinedNotice}>✅ You have already joined</p>
                <button
                  onClick={() => handleUpdateProgress(ch._id)}
                  disabled={progressing === ch._id}
                  className={styles.progressButton}
                >
                  {progressing === ch._id ? "Updating..." : "Report Progress"}
                </button>
              </>
            ) : (
              <button
                onClick={() => handleJoin(ch._id)}
                disabled={joining === ch._id}
                className={styles.joinButton}
              >
                {joining === ch._id ? "Joining..." : "Join Challenge"}
              </button>
            )}
          </div>
        );
      })
    )}
  </div>
);

}

export default ChallengePage;
