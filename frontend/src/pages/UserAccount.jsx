import React, { useEffect, useState, useContext } from "react";
import styles from "../styles/user.module.css";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UserAccount = () => {
  const { user: authUser } = useContext(AuthContext);
  const [selectedAvatar, setSelectedAvatar] = useState("");
   const [uploadError, setUploadError] = useState("");
   const avatarUrls = [
   "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Brooklynn",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Kai",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Luna",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Zephyr",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Nova",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Amaya",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Jocelyn",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Aidan",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Destiny",
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Leo"
];
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bio, setBio] = useState("");
  const [progress, setProgress] = useState(null);
  const [diet, setDiet] = useState(null);
  const [mood, setMood] = useState("normal");
  const [quote, setQuote] = useState("");
  const [activity, setActivity] = useState("running");
  const [duration, setDuration] = useState("");
  const [calorieResult, setCalorieResult] = useState(null);
  const [calorieError, setCalorieError] = useState("");
  const [mealFilter, setMealFilter] = useState({ calories: "", vegan: false });
  const [meals, setMeals] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [newChallenge, setNewChallenge] = useState({ title: "", description: "" });
 const [weight, setWeight] = useState("");
 const [height, setHeight] = useState("");
 const [age, setAge] = useState("");
 const [bmiResult, setBmiResult] = useState(null);
 const [bmiCategory, setBmiCategory] = useState("");
const [nutritionResult, setNutritionResult] = useState(null);
const [nutritionError, setNutritionError] = useState("");






 
  const userId = authUser?.id;


const handlePicChange = async (e) => {
  e.preventDefault();
  console.log("Save avatar triggered"); // ✅ DEBUG

  if (!selectedAvatar) {
    setUploadError("Please select an avatar.");
    return;
  }

  try {
    const res = await axios.put("http://localhost:10063/api/users/profile-picture", {
      userId: user._id,
      profile_pic: selectedAvatar,
    });

    setUser((prev) => ({
      ...prev,
      profilePic: res.data.profile_pic || selectedAvatar,
    }));

    setUploadError(null);
    console.log("Avatar updated successfully");
  } catch (err) {
    console.error("Error updating avatar:", err);
    setUploadError("Error updating avatar.");
  }
};

useEffect(() => {
  const fetchUser = async () => {
    try {
      const res = await axios.get(`http://localhost:10063/api/users/${authUser.id}`);
      setUser(res.data); // includes updated profile_pic
    } catch (err) {
      console.error(" Error fetching user:", err);
    }
  };

  if (authUser?.id) fetchUser();
}, [authUser]);


const calculateNutrition = async () => {
  try {
    const response = await fetch("http://194.94.204.12:10072/foods", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        age: parseInt(age),
        weight: parseFloat(weight),
        height: parseFloat(height),
        gender: "male", 
        goal: "gain_muscle",
        activityLevel: "medium",
      }),
    });

    if (!response.ok) {
      throw new Error("Fehler bei der Nährwertberechnung");
    }

    const data = await response.json();
    console.log("🥗 Nährwerte von API:", data);
    setNutritionResult(data);
    setNutritionError("");
  } catch (error) {
    console.error(error);
    setNutritionError("Berechnung fehlgeschlagen. Bitte überprüfe deine Eingaben.");
  }
};




const calculateBmiCategory = (bmi) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  if (bmi < 35) return "Obesity class I";
  if (bmi < 40) return "Obesity class II";
  return "Obesity class III";
};

const handleBmiSubmit = async (e) => {
  e.preventDefault();

  const options = {
    method: 'GET',
    url: 'https://body-mass-index-bmi-calculator.p.rapidapi.com/metric',
    params: {
      weight: weight,
      height: height
    },
    headers: {
      'X-RapidAPI-Key': 'd844dd81cdmsh7fa6f0d3424bbf6p1c3c90jsnfbcca7b1ec55',
      'X-RapidAPI-Host': 'body-mass-index-bmi-calculator.p.rapidapi.com'
    }
  };

  try {
    const response = await axios.request(options);
    console.log(" BMI API response:", response.data);

    const bmi = response.data.bmi;
    setBmiResult(bmi.toFixed(2));

    // Lokale Berechnung der Kategorie
    const category = calculateBmiCategory(bmi);
    setBmiCategory(category);
  } catch (error) {
    console.error("❌ BMI API error:", error);
  }
};




const handleCreateChallenge = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:10064/api/challenges", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authUser.token}` 
      },
      body: JSON.stringify({
        title: newChallenge.title,
        description: newChallenge.description
       
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Erstellung fehlgeschlagen.");
    }

    const created = await res.json();
    setChallenges([...challenges, created]);
    setNewChallenge({ title: "", description: "" });
    alert("Challenge erfolgreich erstellt!");
  } catch (err) {
    console.error("Fehler beim Erstellen:", err);
    alert(err.message || "Challenge konnte nicht erstellt werden.");
  }
};



  useEffect(() => {
    if (!authUser) {
      navigate("/signin?redirect=/user-account");
    }
  }, [authUser, navigate]);

  useEffect(() => {
    if (!userId) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:10063/api/users/${userId}`);
        const data = await res.json();
        setUser(data);
        setBio(data.bio);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    const fetchLatestDiet = async () => {
      try {
        const res = await fetch(`http://localhost:10065/api/diet/user/${userId}/latest`);
        const data = await res.json();
        setDiet(data);
      } catch (err) {
        console.error("Failed to fetch diet data:", err);
      }
    };

    const fetchLatestProgress = async () => {
      try {
        const res = await fetch(`http://localhost:10065/api/progress/user/${userId}/latest`);
        const data = await res.json();
        setProgress(data);
      } catch (err) {
        console.error("Failed to fetch progress data:", err);
      }
    };

    fetchUser();
    fetchLatestDiet();
    fetchLatestProgress();
  }, [userId]);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const moodMap = {
          normal: "normal",
          tired: "low",
          strong: "high",
        };

        const response = await fetch(`http://localhost:10064/api/quotes?mood=${moodMap[mood]}`);
        const data = await response.json();
        setQuote(data.quote || "Bleib motiviert!");
      } catch (error) {
        console.error("Fehler beim Abrufen des Spruchs:", error);
        setQuote("Motivationsspruch konnte nicht geladen werden.");
      }
    };

    fetchQuote();
  }, [mood]);

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = () => {
    const query = new URLSearchParams();
    if (mealFilter.calories) query.append("calories", mealFilter.calories);
    query.append("vegan", mealFilter.vegan);

    fetch(`http://localhost:10062/api/meals?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => setMeals(data))
      .catch((err) => console.error("Error fetching meals:", err));
  };

  const handleMealFilter = (e) => {
    e.preventDefault();
    fetchMeals();
  };

  const handleBioUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:10063/api/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bio })
      });
      const updatedUser = await res.json();
      setUser(updatedUser);
      alert("Bio updated successfully.");
    } catch (err) {
      console.error("Failed to update bio:", err);
      alert("Error updating bio.");
    }
  };


  const deleteItem = async (itemType) => {
    if (window.confirm(`Are you sure you want to delete this ${itemType}?`)) {
      const endpoint = itemType === "diet" ? `diet/${diet._id}` : `progress/${progress._id}`;
      try {
        await fetch(`http://localhost:10065/api/${endpoint}`, { method: "DELETE" });
        if (itemType === "diet") setDiet(null);
        if (itemType === "progress") setProgress(null);
        alert(`${itemType} deleted.`);
      } catch (err) {
        alert(`Failed to delete ${itemType}.`);
      }
    }
  };


const handleCalorieSubmit = async (e) => {
  e.preventDefault();
  setCalorieError("");
  setCalorieResult(null);

  try {
    const response = await axios.get("https://api.api-ninjas.com/v1/caloriesburned", {
      params: { activity },
      headers: {
        "X-Api-Key": "Qhe5fOkvIwd8hUs7EYuv6g==BjwB2YtYFocoqPZi",
      },
    });

    const data = response.data[0];
    const durationInMinutes = parseFloat(duration);
    if (isNaN(durationInMinutes) || durationInMinutes <= 0) {
      setCalorieError("Bitte gültige Zeit angeben.");
      return;
    }

    const caloriesPerMinute = data.calories_per_hour / 60;
    const totalCalories = caloriesPerMinute * durationInMinutes;

    setCalorieResult({
      ...data,
      duration: durationInMinutes,
      totalCalories: totalCalories.toFixed(2),
    });
  } catch (err) {
    setCalorieError("Fehler bei der API-Anfrage.");
  }
};


  const handleLogDiet = async () => {
    const mealDate = prompt("Enter meal date (YYYY-MM-DD):");
    const mealDescription = prompt("Enter meal description:");
    const calories = parseInt(prompt("Enter calories:"), 10);

    try {
      const res = await fetch("http://localhost:10065/api/diet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: userId, mealDate, mealDescription, calories })
      });
      const data = await res.json();
      setDiet(data);
      alert("Diet logged successfully.");
    } catch (err) {
      alert("Failed to log diet.");
    }
  };

  const handleUpdateDiet = async () => {
    const mealDescription = prompt("Update meal description:", diet.meal_description);
    const calories = parseInt(prompt("Update calories:", diet.calories), 10);

    try {
      const res = await fetch(`http://localhost:10065/api/diet/${diet._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mealDescription, calories })
      });
      const updated = await res.json();
      setDiet(updated);
      alert("Diet updated successfully.");
    } catch (err) {
      alert("Failed to update diet.");
    }
  };

  const handleLogProgress = async () => {
    const weight = parseFloat(prompt("Enter weight (kg):"));
    const bodyFat = parseFloat(prompt("Enter body fat (%):"));
    const muscleMass = parseFloat(prompt("Enter muscle mass (%):"));
    const progressDate = prompt("Enter progress date (YYYY-MM-DD):", new Date().toISOString().split('T')[0]);

    if (isNaN(weight) || isNaN(bodyFat) || isNaN(muscleMass) || !progressDate) {
      alert("All fields must be valid.");
      return;
    }

    try {
      const res = await fetch("http://localhost:10065/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: userId,
          weight,
          bodyFat,
          muscleMass,
          progressDate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Server rejected the request.");
      }

      setProgress(data);
      alert("Progress recorded successfully.");
    } catch (err) {
      alert("Failed to log progress: " + err.message);
    }
  };

  const handleUpdateProgress = async () => {
    const weight = parseFloat(prompt("Update weight (kg):", progress.weight));
    const bodyFat = parseFloat(prompt("Update body fat (%):", progress.bodyFat));
    const muscleMass = parseFloat(prompt("Update muscle mass (%):", progress.muscleMass));
    const progressDate = prompt("Update date (YYYY-MM-DD):", progress.progressDate);

    if (isNaN(weight) || isNaN(bodyFat) || isNaN(muscleMass) || !progressDate) {
      alert("All fields must be valid.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:10065/api/progress/${progress._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: userId,
          weight,
          bodyFat,
          muscleMass,
          progressDate,
        }),
      });

      const updated = await res.json();
      setProgress(updated);
      alert("Progress updated successfully.");
    } catch (err) {
      alert("Failed to update progress.");
    }
  };

  if (!user) return <p>Loading user data...</p>;

 
return (
  <div className={styles.container}>

    {/* === Profile Header with Avatar === */}
    <div className={styles.profileHeader}>
      <form onSubmit={handlePicChange}>
        <div className={styles.profilePicContainer}>
         <img
  src={selectedAvatar || user.profile_pic || "/images/default.jpg"}
  alt="Profile"
  className={styles.profilePic}
/>

        </div>

        <div className={styles.avatarOptions}>
          {avatarUrls.map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`Avatar ${index + 1}`}
              className={`${styles.avatarOption} ${
                selectedAvatar === url ? styles.selected : ""
              }`}
              onClick={() => setSelectedAvatar(url)}
            />
          ))}
        </div>

        <button type="submit" className={styles.btn}>Save Avatar</button>
        {uploadError && <p className={styles.errorMessage}>{uploadError}</p>}
      </form>
    </div>

    {/* === User Details === */}
    <div className={styles.profileDetails}>
      <h1>{user.username}</h1>
      <p className={styles.role}>{user.role || "Member"}</p>
      <blockquote>{user.bio || "Achieve your best self, one step at a time."}</blockquote>
    </div>

    {/* === Bio Section === */}
    <div className={styles.bio}>
      <h2>Bio</h2>
      <form onSubmit={handleBioUpdate}>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
        <button type="submit" className={styles.btn}>Update Bio</button>
      </form>
    </div>

    {/* === Progress & Diet Cards === */}
    <div className={styles.infoGrid}>
      {/* Progress */}
      <div className={styles.card}>
        <h2>Your Fitness Progress</h2>
        {progress ? (
          <>
            <ul>
              <li><strong>Weight:</strong> {progress.weight} kg</li>
              <li><strong>Body Fat:</strong> {progress.bodyFat} %</li>
              <li><strong>Muscle Mass:</strong> {progress.muscleMass} %</li>
              <li><strong>Date:</strong> {progress.progressDate}</li>
            </ul>
            <button className={styles.btn} onClick={handleUpdateProgress}>Update</button>
            <button className={`${styles.btn} ${styles.deleteBtn}`} onClick={() => deleteItem("progress")}>Delete</button>
          </>
        ) : (
          <button className={styles.btn} onClick={handleLogProgress}>Log Progress</button>
        )}
      </div>

      {/* Diet */}
      <div className={styles.card}>
        <h2>Your Diet Plan</h2>
        {diet ? (
          <>
            <ul>
              <li><strong>Date:</strong> {diet.mealDate}</li>
              <li><strong>Description:</strong> {diet.mealDescription}</li>
              <li><strong>Calories:</strong> {diet.calories} kcal</li>
            </ul>
            <button className={styles.btn} onClick={handleUpdateDiet}>Update</button>
            <button className={`${styles.btn} ${styles.deleteBtn}`} onClick={() => deleteItem("diet")}>Delete</button>
          </>
        ) : (
          <button className={styles.btn} onClick={handleLogDiet}>Log Diet</button>
        )}
      </div>
    </div>

    {/* === Create Challenge === */}
    <form onSubmit={handleCreateChallenge} className={styles.challengeForm}>
      <input
        type="text"
        name="title"
        value={newChallenge.title}
        onChange={(e) => setNewChallenge({ ...newChallenge, title: e.target.value })}
        placeholder="Challenge Title"
        required
      />
      <textarea
        name="description"
        value={newChallenge.description}
        onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
        placeholder="Challenge Description"
        required
      />
      <label>
        Start Date:
        <input
          type="date"
          value={newChallenge.startDate}
          onChange={(e) => setNewChallenge({ ...newChallenge, startDate: e.target.value })}
          required
        />
      </label>
      <label>
        End Date:
        <input
          type="date"
          value={newChallenge.endDate}
          onChange={(e) => setNewChallenge({ ...newChallenge, endDate: e.target.value })}
          required
        />
      </label>

      <pre style={{ color: "gray", fontSize: "0.8rem" }}>
        {JSON.stringify(newChallenge, null, 2)}
      </pre>

      <button type="submit">Create Challenge</button>
    </form>

    {/* === Motivation Feature === */}
    <section className={styles.featureContainer}>
      <h2>Motivationsspruch</h2>
      <div className={styles.formInlineGroup}>
        <label htmlFor="mood-select">Wie fühlst du dich?</label>
        <select
          id="mood-select"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        >
          <option value="normal">Mir geht's gut</option>
          <option value="tired">Ich bin müde</option>
          <option value="strong">Ich bin motiviert!</option>
        </select>
      </div>
      <div className={styles.quoteBox}>{quote}</div>
    </section>

    {/* === Calorie Burn Feature === */}
    <section className={styles.featureContainer}>
      <h2>Kalorienverbrauch berechnen</h2>
      <form onSubmit={handleCalorieSubmit} className={styles.formInlineGroup}>
        <label htmlFor="activity-select">Aktivität:</label>
        <select
          id="activity-select"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          required
        >
          <option value="running">Laufen</option>
          <option value="walking">Gehen</option>
          <option value="cycling">Radfahren</option>
          <option value="swimming">Schwimmen</option>
          <option value="yoga">Yoga</option>
          <option value="aerobics">Aerobic</option>
        </select>

        <label htmlFor="duration">Dauer (Minuten):</label>
        <input
          type="number"
          id="duration"
          min="1"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />

        <button type="submit">Berechnen</button>
      </form>

      {calorieError && <p className={styles.error}>{calorieError}</p>}
      {calorieResult && (
        <div className={styles.calorieResult}>
          <p><strong>Aktivität:</strong> {calorieResult.name}</p>
          <p><strong>Dauer:</strong> {calorieResult.duration} Minuten</p>
          <p><strong>Verbrauch:</strong> {calorieResult.totalCalories} kcal</p>
        </div>
      )}
    </section>
    

<div className={styles.nutritionContainer}>
  <h3>Nährwerte berechnen</h3>
  <div className={styles.nutritionInputs}>
    <input
      type="number"
      placeholder="Alter"
      value={age}
      onChange={(e) => setAge(e.target.value)}
    />
    <input
      type="number"
      placeholder="Gewicht (kg)"
      value={weight}
      onChange={(e) => setWeight(e.target.value)}
    />
    <input
      type="number"
      placeholder="Größe (cm)"
      value={height}
      onChange={(e) => setHeight(e.target.value)}
    />
  </div>

  <button className={styles.nutritionButton} onClick={calculateNutrition}>
    Berechnen
  </button>

  {nutritionResult && (
  <div className={styles.nutritionBox}>
    <p>Kalorien: {nutritionResult.nutrition.calories} kcal</p>
    <p>Eiweiß: {nutritionResult.nutrition.protein} g</p>
    <p>Kohlenhydrate: {nutritionResult.nutrition.carbs} g</p>
    <p>Fett: {nutritionResult.nutrition.fat} g</p>
  </div>
)}


  {nutritionError && <p className={styles.nutritionError}>{nutritionError}</p>}
</div>



<div className={styles.card}>
  <h2>BMI Calculator</h2>
  <form onSubmit={handleBmiSubmit} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
    <label>
      Age:
      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
    </label>
    <label>
      Weight (kg):
      <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
    </label>
    <label>
      Height (cm):
      <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
    </label>
    <button type="submit" className={styles.btn}>Calculate</button>
  </form>

  {bmiResult && (
    <div style={{ marginTop: "20px", color: "#fff" }}>
      <p><strong>BMI:</strong> {bmiResult}</p>
<p><strong>Category:</strong> {bmiCategory}</p>

    </div>
  )}
</div>





    {/* === Meal Plan Finder === */}
    <section className={styles.mealPlanFinder}>
      <h2>Meal Plan Finder</h2>
      <form onSubmit={handleMealFilter}>
        <input
          type="number"
          placeholder="Calories"
          value={mealFilter.calories}
          onChange={(e) => setMealFilter({ ...mealFilter, calories: e.target.value })}
        />
        <label>
          <input
            type="checkbox"
            checked={mealFilter.vegan}
            onChange={(e) => setMealFilter({ ...mealFilter, vegan: e.target.checked })}
          /> Vegan
        </label>
        <button type="submit">Search</button>
      </form>
      <ul>
        {meals.length > 0 ? (
          meals.map((meal) => (
            <li key={meal._id || meal.id}>
              {meal.name} – {meal.calories} kcal {meal.vegan ? "(Vegan)" : ""}
            </li>
          ))
        ) : (
          <li>No meals found.</li>
        )}
      </ul>
    </section>
  </div>
);
}

export default UserAccount;
