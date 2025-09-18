import React, { useEffect, useState } from "react";
import styles from "../styles/admin.module.css";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboard = () => {
  const [userCount, setUserCount] = useState(0);
  const [usernames, setUsernames] = useState([]);
  const [membershipStats, setMembershipStats] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, bookingsRes, messagesRes] = await Promise.all([
        fetch("http://localhost:10063/api/users/admin-stats/all"),
        fetch("http://localhost:10065/api/bookings"),
        fetch("http://localhost:10065/api/messages")
      ]);

      const statsData = await statsRes.json();
      const bookingsData = await bookingsRes.json();
      const messagesData = await messagesRes.json();

      setUserCount(statsData.userCount || 0);
      setUsernames(statsData.usernames?.map((u) => u.username) || []);
      setMembershipStats(
        statsData.membershipStats?.map((stat) => ({
          membership_plan: stat._id,
          total: stat.total,
        })) || []
      );
      setBookings(bookingsData || []);
      setMessages(messagesData || []);
    } catch (err) {
      setError("Failed to load admin data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const chartData = {
    labels: membershipStats.map((stat) => stat.membership_plan),
    datasets: [
      {
        label: "Membership Count",
        data: membershipStats.map((stat) => stat.total),
        backgroundColor: ["#f4a261", "#e76f51", "#2a9d8f"],
        borderColor: ["#f4a261", "#e76f51", "#2a9d8f"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.adminDashboard}>
      <h1 className={styles.title}>Admin Dashboard</h1>
      <div className={styles.dashboardContainer}>
        <div className={styles.dashboardCard}>
          <h2>Total Users</h2>
          <p>{userCount}</p>
          <ul>
            {usernames.length > 0 ? (
              usernames.map((username, i) => <li key={i}>{username}</li>)
            ) : (
              <li>No users available</li>
            )}
          </ul>
        </div>

        <div className={styles.dashboardCard}>
          <h2>Membership Statistics</h2>
          <Bar data={chartData} options={options} />
          <ul>
            {membershipStats.length > 0 ? (
              membershipStats.map((stat, i) => (
                <li key={i}>
                  {stat.membership_plan}: {stat.total}
                </li>
              ))
            ) : (
              <li>No membership data available</li>
            )}
          </ul>
        </div>

        <div className={styles.dashboardCard}>
          <h2>User Bookings</h2>
          <table className={styles.dashboardTable}>
            <thead>
              <tr>
                <th>Username</th>
                <th>Trainer</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((booking, i) => (
                  <tr key={i}>
                   <td>{booking.user?.username || 'N/A'}</td>
                   <td>{booking.trainer?.name || 'N/A'}</td>
                    <td>{booking.bookingDate}</td>
                    <td>{booking.bookingTime}</td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No bookings available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.dashboardCard}>
          <h2>Contact Messages</h2>
          <ul>
            {messages.length > 0 ? (
              messages.map((msg, i) => (
                <li key={i}>
                  <strong>{msg.name}</strong> ({msg.email}): {msg.message}
                </li>
              ))
            ) : (
              <li>No contact messages available</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
