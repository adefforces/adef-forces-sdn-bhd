<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ADEF FORCES SDN. BHD.</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: #f4f7fb;
      color: #222;
      line-height: 1.6;
    }

    header {
      background: #003b8f;
      color: white;
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .logo-box {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .logo-box img {
      width: 70px;
      height: 70px;
      border-radius: 12px;
      object-fit: cover;
      background: white;
      padding: 5px;
    }

    nav a {
      color: white;
      text-decoration: none;
      margin-left: 20px;
      font-weight: bold;
    }

    nav a:hover {
      color: #ffd700;
    }

    .hero {
      background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('SG-5-737x540.jpg');
      background-size: cover;
      background-position: center;
      color: white;
      text-align: center;
      padding: 120px 20px;
    }

    .hero h1 {
      font-size: 50px;
      margin-bottom: 20px;
    }

    .hero p {
      max-width: 800px;
      margin: auto;
      font-size: 20px;
    }

    .btn {
      display: inline-block;
      margin-top: 30px;
      background: #ffd700;
      color: black;
      padding: 14px 30px;
      text-decoration: none;
      border-radius: 8px;
      font-weight: bold;
    }

    section {
      padding: 70px 20px;
    }

    .container {
      max-width: 1200px;
      margin: auto;
    }

    h2 {
      text-align: center;
      margin-bottom: 40px;
      color: #003b8f;
      font-size: 38px;
    }

    .about p {
      text-align: center;
      max-width: 900px;
      margin: auto;
      font-size: 18px;
    }

    .services,
    .vacancies {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 25px;
    }

    .card {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: 0.3s;
    }

    .card:hover {
      transform: translateY(-8px);
    }

    .card h3 {
      color: #003b8f;
      margin-bottom: 15px;
    }

    .gallery {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .gallery img {
      width: 100%;
      border-radius: 15px;
      height: 250px;
      object-fit: cover;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .contact {
      background: #003b8f;
      color: white;
      text-align: center;
    }

    .contact p {
      margin: 12px 0;
      font-size: 18px;
    }

    footer {
      background: black;
      color: #aaa;
      text-align: center;
      padding: 20px;
    }

    @media(max-width:768px){
      .hero h1 {
        font-size: 34px;
      }

      nav {
        margin-top: 15px;
      }
    }
  </style>
</head>

<body>

  <header>
    <div class="logo-box">
      <img src="lo.jpg" alt="ADEF FORCES Logo">

      <div>
        <h1>ADEF FORCES SDN. BHD.</h1>
        <p>Malaysia Security & Workforce Solutions</p>
      </div>
    </div>

    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#vacancy">Vacancy</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <section class="hero" id="home">
    <h1>Professional Security Services in Malaysia</h1>

    <p>
      ADEF FORCES SDN. BHD. provides trusted security manpower,
      workforce management, and recruitment solutions with professionalism,
      discipline, and commitment.
    </p>

    <a href="#contact" class="btn">Contact Us</a>
  </section>

  <section class="about" id="about">
    <div class="container">
      <h2>About Company</h2>

      <p>
        ADEF FORCES SDN. BHD. is a Malaysia-based security and manpower company.
        We specialize in providing professional security guards, workforce recruitment,
        and manpower support services for various industries and organizations.
      </p>
    </div>
  </section>

  <section id="services">
    <div class="container">
      <h2>Our Services</h2>

      <div class="services">
        <div class="card">
          <h3>Security Guard Services</h3>
          <p>
            Highly trained and disciplined security personnel for commercial,
            industrial, and residential sectors.
          </p>
        </div>

        <div class="card">
          <h3>Recruitment Services</h3>
          <p>
            Professional recruitment solutions for skilled and unskilled manpower.
          </p>
        </div>

        <div class="card">
          <h3>Workforce Management</h3>
          <p>
            Complete manpower coordination and operational support services.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section id="vacancy">
    <div class="container">
      <h2>Current Vacancies</h2>

      <div class="vacancies">
        <div class="card">
          <h3>Security Guard</h3>
          <p>Salary: RM 1800 - RM 2500</p>
        </div>

        <div class="card">
          <h3>General Worker</h3>
          <p>Salary: RM 1500 - RM 2200</p>
        </div>

        <div class="card">
          <h3>Supervisor</h3>
          <p>Salary: RM 2500 - RM 3500</p>
        </div>
      </div>
    </div>
  </section>

  <section id="gallery">
    <div class="container">
      <h2>Company Gallery</h2>

      <div class="gallery">
        <img src="SG-1-480x480.jpg" alt="Security Team">
        <img src="SG-5-737x540.jpg" alt="Security Training">
      </div>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="container">
      <h2 style="color:white;">Contact Us</h2>

      <p><strong>Company:</strong> ADEF FORCES SDN. BHD.</p>
      <p><strong>Country:</strong> Malaysia</p>
      <p><strong>Phone:</strong> +60 XXX-XXXXXXX</p>
      <p><strong>Email:</strong> info@adefforces.com</p>
    </div>
  </section>

  <footer>
    © 2026 ADEF FORCES SDN. BHD. All Rights Reserved.
  </footer>

</body>
</html>
