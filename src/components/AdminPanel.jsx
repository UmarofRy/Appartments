import React, { useState, useEffect } from "react";
import {
  PlusCircle,
  Trash2,
  PencilLine,
  LayoutDashboard,
  Settings,
  Sun,
  Moon,
  Home,
  TrendingUp,
  Users,
  Eye,
  Download,
  Search,
  Filter,
  Bell,
  LogOut,
  Maximize2,
  BarChart3,
} from "lucide-react";
import "./AdminPanel.css";
import UsersList from "./UsersList";

export default function AdminPanel() {
  const [bar, setBar] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [apartments, setApartments] = useState([]);
  const [deletedApartments, setDeletedApartments] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "light-mode";
  }, [darkMode]);

  useEffect(() => {
    fetch("https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov")
      .then((res) => res.json())
      .then((data) => setApartments(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const [data, setData] = useState([]);
  const API_URL = "https://68986980ddf05523e55ed4e8.mockapi.io/home/umarov";

  // Ma'lumotlarni olish
  const fetchData = async () => {
    try {
      const res = await fetch(API_URL);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Xatolik:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredApartments = apartments.filter(
    (apartment) =>
      apartment.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apartment.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const newApartment = {
      title: form.title.value,
      location: form.location.value,
      price: Number(form.price.value),
      rooms: Number(form.rooms.value),
      bathrooms: Number(form.bathrooms.value),
      size: Number(form.size.value),
      img: form.img.value,
      description: form.description.value,
      isAvailable: form.isAvailable.checked,
    };

    fetch(
      "https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newApartment),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setApartments([...apartments, data]);
        form.reset();
        alert("Property added successfully!");
      })
      .catch((err) => console.error("POST error:", err));
  }

  function handleDelete(id) {
    const deletedItem = apartments.find((a) => a.id === id);
    if (!deletedItem) return;

    if (window.confirm("Are you sure you want to delete this property?")) {
      setApartments((prev) => prev.filter((item) => item.id !== id));
      setDeletedApartments((prev) => [...prev, deletedItem]);

      fetch(
        `https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov/${id}`,
        {
          method: "DELETE",
        }
      ).catch((err) => console.error("Delete error:", err));
    }
  }

  function handleRestore(item) {
    setApartments((prev) => [...prev, item]);
    setDeletedApartments((prev) => prev.filter((i) => i.id !== item.id));

    fetch(
      "https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      }
    ).catch((err) => console.error("Restore error:", err));
  }

  function handlePermanentDelete(id) {
    if (
      window.confirm(
        "This will permanently delete the property. This action cannot be undone."
      )
    ) {
      setDeletedApartments((prev) => prev.filter((item) => item.id !== id));
    }
  }

  function handleLogout() {
    if (window.confirm("Are you sure you want to logout?")) {
      window.location.href = "/";
    }
  }

  const stats = {
    totalProperties: apartments.length,
    availableProperties: apartments.filter((a) => a.isAvailable).length,
    totalValue: apartments.reduce((sum, a) => sum + (a.price || 0), 0),
    avgPrice:
      apartments.length > 0
        ? apartments.reduce((sum, a) => sum + (a.price || 0), 0) /
          apartments.length
        : 0,
  };

  return (
    <div className={`admin-container ${darkMode ? "dark" : "light"}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" className="logo-svg">
                <rect
                  x="8"
                  y="15"
                  width="24"
                  height="20"
                  className="building-main"
                />
                <rect
                  x="12"
                  y="10"
                  width="16"
                  height="25"
                  className="building-tower"
                />
                <rect
                  x="10"
                  y="18"
                  width="3"
                  height="3"
                  className="window-small"
                />
                <rect
                  x="15"
                  y="18"
                  width="3"
                  height="3"
                  className="window-small"
                />
                <rect
                  x="20"
                  y="18"
                  width="3"
                  height="3"
                  className="window-small"
                />
                <rect
                  x="25"
                  y="18"
                  width="3"
                  height="3"
                  className="window-small"
                />
                <circle cx="20" cy="6" r="2" className="crown" />
              </svg>
            </div>
            <div className="logo-text">
              <h1 className="brand-name">Umarov</h1>
              <span className="admin-label">Admin Panel</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-button ${bar === "dashboard" ? "active" : ""}`}
            onClick={() => setBar("dashboard")}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-button ${bar === "add" ? "active" : ""}`}
            onClick={() => setBar("add")}
          >
            <PlusCircle size={20} />
            <span>Add Property</span>
          </button>

          <button
            className={`nav-button ${bar === "edit" ? "active" : ""}`}
            onClick={() => setBar("edit")}
          >
            <PencilLine size={20} />
            <span>Zakazlar</span>
          </button>

          <button
            className={`nav-button ${bar === "users" ? "active" : ""}`}
            onClick={() => setBar("users")}
          >
            <PencilLine size={20} />
            <span>User list</span>
          </button>

          <button
            className={`nav-button ${bar === "delete" ? "active" : ""}`}
            onClick={() => setBar("delete")}
          >
            <Trash2 size={20} />
            <span>Manage Properties</span>
          </button>

          <button
            className={`nav-button ${bar === "trash" ? "active" : ""}`}
            onClick={() => setBar("trash")}
          >
            <Trash2 size={20} />
            <span>Trash Bin</span>
          </button>

          <button
            className={`nav-button ${bar === "settings" ? "active" : ""}`}
            onClick={() => setBar("settings")}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="theme-toggle">
            <button
              className="toggle-button"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="content-header">
          <div className="header-left">
            <h2 className="page-title">
              {bar === "dashboard" && "Dashboard Overview"}
              {bar === "add" && "Add New Property"}
              {bar === "edit" && "Edit Properties"}
              {bar === "users" && "Users list"}
              {bar === "delete" && "Manage Properties"}
              {bar === "trash" && "Trash Bin"}
              {bar === "settings" && "Settings"}
            </h2>
          </div>

          <div className="header-right">
            <div className="search-container">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="notification-container">
              <button
                className="notification-button"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <Bell size={20} />
                <span className="notification-badge">3</span>
              </button>

              {isNotificationOpen && (
                <div className="notification-dropdown">
                  <div className="notification-header">
                    <h4>Notifications</h4>
                  </div>
                  <div className="notification-list">
                    <div className="notification-item">
                      <div className="notification-content">
                        <p>New property inquiry received</p>
                        <span className="notification-time">2 minutes ago</span>
                      </div>
                    </div>
                    <div className="notification-item">
                      <div className="notification-content">
                        <p>Property listing expired</p>
                        <span className="notification-time">1 hour ago</span>
                      </div>
                    </div>
                    <div className="notification-item">
                      <div className="notification-content">
                        <p>Monthly report is ready</p>
                        <span className="notification-time">3 hours ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="content-area">
          {bar === "dashboard" && (
            <section className="dashboard">
              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <Home size={24} />
                  </div>
                  <div className="stat-content">
                    <h3>{stats.totalProperties}</h3>
                    <p>Total Properties</p>
                  </div>
                  <div className="stat-trend positive">
                    <TrendingUp size={16} />
                    <span>+12%</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <Eye size={24} />
                  </div>
                  <div className="stat-content">
                    <h3>{stats.availableProperties}</h3>
                    <p>Available Properties</p>
                  </div>
                  <div className="stat-trend positive">
                    <TrendingUp size={16} />
                    <span>+8%</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <BarChart3 size={24} />
                  </div>
                  <div className="stat-content">
                    <h3>${stats.totalValue.toLocaleString()}</h3>
                    <p>Total Portfolio Value</p>
                  </div>
                  <div className="stat-trend positive">
                    <TrendingUp size={16} />
                    <span>+15%</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <Users size={24} />
                  </div>
                  <div className="stat-content">
                    <h3>${Math.round(stats.avgPrice).toLocaleString()}</h3>
                    <p>Average Price</p>
                  </div>
                  <div className="stat-trend positive">
                    <TrendingUp size={16} />
                    <span>+5%</span>
                  </div>
                </div>
              </div>

              {/* Recent Properties */}
              <div className="dashboard-section">
                <div className="section-header">
                  <h3>Recent Properties</h3>
                  <button className="btn btn-secondary">
                    <Download size={16} />
                    Export Data
                  </button>
                </div>
                <div className="properties-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Location</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {apartments
                        .slice(0, apartments.length)
                        .map((property) => (
                          <tr key={property.id}>
                            <td>
                              <div className="property-cell">
                                <img
                                  src={property.img}
                                  alt={property.title}
                                  className="property-thumb"
                                />
                                <span>{property.title}</span>
                              </div>
                            </td>
                            <td>{property.location}</td>
                            <td>${property.price?.toLocaleString()}</td>
                            <td>
                              <span
                                className={`status ${
                                  property.isAvailable
                                    ? "available"
                                    : "unavailable"
                                }`}
                              >
                                {property.isAvailable
                                  ? "Available"
                                  : "Unavailable"}
                              </span>
                            </td>
                            <td>
                              <div className="table-actions">
                                <button
                                  className="btn-icon"
                                  onClick={() => {
                                    setSelectedItem(property);
                                    setBar("edit");
                                  }}
                                >
                                  <PencilLine size={16} />
                                </button>
                                <button
                                  className="btn-icon delete"
                                  onClick={() => handleDelete(property.id)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {bar === "add" && (
            <section className="content-card">
              <div className="card-header">
                <h3>Add New Property</h3>
                <p>Create a new property listing for your portfolio</p>
              </div>
              <form className="property-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="label-text">Property Title</label>
                    <input
                      type="text"
                      name="title"
                      placeholder="Enter property title"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="label-text">Location</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter location"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="label-text">Price ($)</label>
                    <input
                      type="number"
                      name="price"
                      placeholder="Enter price"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="label-text">Size (m²)</label>
                    <input
                      type="number"
                      name="size"
                      placeholder="Enter size"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="label-text">Rooms</label>
                    <input
                      type="number"
                      name="rooms"
                      placeholder="Number of rooms"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="label-text">Bathrooms</label>
                    <input
                      type="number"
                      name="bathrooms"
                      placeholder="Number of bathrooms"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="label-text">Image URL</label>
                  <input
                    type="url"
                    name="img"
                    placeholder="Enter image URL"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="label-text">Description</label>
                  <textarea
                    name="description"
                    placeholder="Enter property description"
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" name="isAvailable" defaultChecked />
                    <span className="checkmark"></span>
                    Property is available for sale
                  </label>
                </div>

                <button type="submit" className="btn btn-primary">
                  <PlusCircle size={18} />
                  Add Property
                </button>
              </form>
            </section>
          )}

          {bar === "edit" && (
            <section className="content-card">
              <div className="card-header">
                <h3>Edit Properties</h3>
                <p>Select a property to edit its details</p>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Full Name</th>
                    <th>Cvartira id</th>
                    <th>Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        Ma'lumot topilmadi...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          )}

          {bar === "users" && (
            <section className="content-card">
              <h2>Registered Users</h2>
              <UsersList/>
            </section>
          )}

          {bar === "delete" && (
            <section className="content-card">
              <div className="card-header">
                <h3>Manage Properties</h3>
                <p>Delete properties from your portfolio</p>
              </div>
              <div className="properties-grid">
                {filteredApartments.map((item) => (
                  <div key={item.id} className="property-card delete-mode">
                    <img src={item.img} alt={item.title} />
                    <div className="property-info">
                      <h4>{item.title}</h4>
                      <p>{item.location}</p>
                      <span className="price">
                        ${item.price?.toLocaleString()}
                      </span>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {bar === "trash" && (
            <section className="content-card">
              <div className="card-header">
                <h3>Trash Bin</h3>
                <p>Restore or permanently delete properties</p>
              </div>
              <div className="properties-grid">
                {deletedApartments.map((item) => (
                  <div key={item.id} className="property-card trash-mode">
                    <img src={item.img} alt={item.title} />
                    <div className="property-info">
                      <h4>{item.title}</h4>
                      <p>{item.location}</p>
                      <span className="price">
                        ${item.price?.toLocaleString()}
                      </span>
                    </div>
                    <div className="trash-actions">
                      <button
                        className="restore-button"
                        onClick={() => handleRestore(item)}
                      >
                        Restore
                      </button>
                      <button
                        className="delete-permanent-button"
                        onClick={() => handlePermanentDelete(item.id)}
                      >
                        Delete Forever
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {deletedApartments.length === 0 && (
                <div className="empty-state">
                  <Trash2 size={48} />
                  <h4>Trash is empty</h4>
                  <p>No deleted properties found</p>
                </div>
              )}
            </section>
          )}

          {bar === "settings" && (
            <section className="content-card">
              <div className="card-header">
                <h3>Settings</h3>
                <p>Manage your admin preferences and site configuration</p>
              </div>
              <div className="settings-content">
                <div className="settings-section">
                  <h4>Appearance</h4>
                  <div className="setting-item">
                    <label>Theme Preference</label>
                    <div className="theme-options">
                      <button
                        className={`theme-option ${!darkMode ? "active" : ""}`}
                        onClick={() => setDarkMode(false)}
                      >
                        <Sun size={18} />
                        Light
                      </button>
                      <button
                        className={`theme-option ${darkMode ? "active" : ""}`}
                        onClick={() => setDarkMode(true)}
                      >
                        <Moon size={18} />
                        Dark
                      </button>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h4>Notifications</h4>
                  <div className="setting-item">
                    <label>Email Notifications</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-item">
                    <label>Push Notifications</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>

                <div className="settings-section">
                  <h4>Data & Privacy</h4>
                  <div className="setting-item">
                    <label>Auto-backup</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-item">
                    <label>Analytics</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
