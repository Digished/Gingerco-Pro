# Admin Panel Setup Guide
## Ginger & Co. Events Management System

This guide will help you set up and use the admin panel for managing your Ginger & Co. website.

---

## 🎯 What's Included

Your new admin panel allows you to:

- ✅ **Secure Authentication** - Login with email and password
- ✅ **Content Management** - Edit website text, descriptions, and contact info
- ✅ **Ticket Management** - Create, edit, and delete ticket types
- ✅ **Real-time Updates** - Changes are saved to JSON files
- ✅ **Responsive Design** - Works on desktop and mobile

---

## 📁 Project Structure

```
Gingerco-Pro/
├── admin/                          # Admin panel files
│   ├── index.html                  # Login page
│   ├── dashboard.html              # Dashboard page
│   ├── css/
│   │   └── admin.css              # Admin panel styling
│   └── js/
│       ├── auth.js                # Authentication logic
│       └── dashboard.js           # Dashboard functionality
├── netlify/
│   └── functions/                 # Serverless API endpoints
│       ├── auth-login.js         # Login endpoint
│       ├── verify-token.js       # Token verification
│       ├── get-content.js        # Fetch content
│       ├── update-content.js     # Update content
│       ├── get-tickets.js        # Fetch tickets
│       └── update-tickets.js     # Update tickets
├── data/                          # Data storage
│   ├── users.json                # Admin users
│   ├── content.json              # Site content
│   └── tickets.json              # Ticket information
└── scripts/
    └── generate-password.js      # Password hash generator
```

---

## 🚀 Initial Setup

### Step 1: Install Dependencies

```bash
npm install
```

This installs:
- `bcryptjs` - Password hashing
- `jsonwebtoken` - Authentication tokens
- `netlify-cli` - Local development server

### Step 2: Set Up Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and set a strong JWT secret:
   ```env
   JWT_SECRET=your-super-secret-random-string-here
   NODE_ENV=development
   ```

   **Important:** Generate a random, secure JWT secret for production!

   You can generate one with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

### Step 3: Create Your Admin Account

The default admin credentials are:
- **Email:** `admin@gingerandco.at`
- **Password:** `admin123` (CHANGE THIS IMMEDIATELY!)

To set a new password:

1. Generate a password hash:
   ```bash
   node scripts/generate-password.js YourNewPassword123
   ```

2. Copy the generated hash

3. Open `data/users.json` and replace the password field:
   ```json
   {
     "users": [
       {
         "id": "1",
         "email": "admin@gingerandco.at",
         "password": "PASTE_YOUR_HASH_HERE",
         "role": "admin",
         "createdAt": "2025-10-31T00:00:00.000Z"
       }
     ]
   }
   ```

### Step 4: Test Locally

Start the Netlify development server:

```bash
npm run dev
```

This will start your site at `http://localhost:8888`

Access the admin panel at:
```
http://localhost:8888/admin
```

---

## 🌐 Deploying to Netlify

### Step 1: Configure Netlify

Your `netlify.toml` is already configured. Make sure you have a Netlify account and the site connected.

### Step 2: Set Environment Variables on Netlify

1. Go to your Netlify dashboard
2. Navigate to: **Site settings** → **Environment variables**
3. Add the following:
   - `JWT_SECRET`: Your secure random string (same as local `.env`)
   - `NODE_ENV`: `production`

### Step 3: Deploy

Push your code to your git repository:

```bash
git add .
git commit -m "Add admin panel"
git push
```

Netlify will automatically deploy your site with the admin panel!

### Step 4: Access Admin Panel

Once deployed, access your admin panel at:
```
https://your-site.netlify.app/admin
```

---

## 📝 Using the Admin Panel

### Login

1. Go to `/admin`
2. Enter your email and password
3. Click "Sign In"

### Managing Website Content

1. Click the **"Website Content"** tab
2. Edit any text fields:
   - Hero section (title, subtitle, description)
   - About section
   - Contact information
   - Events page content
3. Click **"Save Changes"**

Changes are immediately saved to `data/content.json`.

### Managing Tickets

1. Click the **"Ticket Management"** tab
2. View existing tickets
3. Edit ticket details:
   - Name
   - Price (in EUR)
   - Description
   - Features (add/remove)
   - Availability
   - Max quantity
4. Click **"+ Add New Ticket"** to create a new ticket type
5. Click **"Delete"** on any ticket to remove it
6. Click **"Save All Tickets"** when done

Changes are saved to `data/tickets.json`.

---

## 🔐 Security Best Practices

### For Production:

1. **Strong JWT Secret**
   - Use a random 64-character string
   - Never commit it to git
   - Store it only in Netlify environment variables

2. **Strong Passwords**
   - Use passwords with at least 12 characters
   - Include uppercase, lowercase, numbers, and symbols
   - Never use "admin123" or similar

3. **HTTPS Only**
   - Netlify provides HTTPS by default
   - Never use the admin panel over HTTP

4. **Regular Updates**
   - Keep dependencies updated
   - Monitor for security advisories

5. **Backup Data**
   - Regularly backup your `data/` folder
   - Consider using git to version control changes

---

## 🔧 Troubleshooting

### Can't Login

**Issue:** Invalid credentials error

**Solutions:**
1. Verify email matches exactly what's in `data/users.json`
2. Regenerate password hash if you changed the password
3. Check browser console for errors
4. Clear localStorage and try again

### Changes Not Saving

**Issue:** Content or tickets don't update

**Solutions:**
1. Check that you're logged in as an admin
2. Verify JWT_SECRET is set correctly in Netlify
3. Check Netlify function logs for errors
4. Ensure `data/` folder has write permissions

### 401 Unauthorized Error

**Issue:** API requests fail with 401

**Solutions:**
1. Token may have expired (24hr lifetime) - login again
2. JWT_SECRET mismatch between local and Netlify
3. Check that Authorization header is being sent

### 500 Server Error

**Issue:** Serverless functions fail

**Solutions:**
1. Check Netlify function logs
2. Verify `data/` files exist and are valid JSON
3. Ensure dependencies are installed
4. Check that functions are deployed correctly

---

## 👥 Adding More Admin Users

To add another admin user:

1. Generate a password hash:
   ```bash
   node scripts/generate-password.js TheirPassword123
   ```

2. Edit `data/users.json` and add a new user object:
   ```json
   {
     "users": [
       {
         "id": "1",
         "email": "admin@gingerandco.at",
         "password": "...",
         "role": "admin",
         "createdAt": "2025-10-31T00:00:00.000Z"
       },
       {
         "id": "2",
         "email": "newadmin@gingerandco.at",
         "password": "PASTE_NEW_HASH_HERE",
         "role": "admin",
         "createdAt": "2025-10-31T00:00:00.000Z"
       }
     ]
   }
   ```

3. Commit and push the changes

---

## 📊 API Endpoints

Your admin panel uses these serverless functions:

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/auth-login` | POST | Login with email/password | No |
| `/api/verify-token` | GET | Verify JWT token | Yes |
| `/api/get-content` | GET | Get website content | Yes |
| `/api/update-content` | POST | Update website content | Yes (Admin) |
| `/api/get-tickets` | GET | Get ticket data | Yes |
| `/api/update-tickets` | POST | Update ticket data | Yes (Admin) |

---

## 🎨 Customization

### Changing Branding Colors

Edit `admin/css/admin.css` and modify the CSS variables:

```css
:root {
    --primary-gold: #D4AF37;    /* Change to your brand color */
    --dark-bg: #1a1a1a;
    /* ... other colors */
}
```

### Adding New Content Fields

1. Add the field to `data/content.json`
2. Add corresponding input in `admin/dashboard.html`
3. Update `populateContentForm()` in `admin/js/dashboard.js`

---

## 📞 Support

For issues or questions:
- Email: info@gingerandco.at
- Check Netlify function logs for errors
- Review browser console for client-side issues

---

## 📄 License

Copyright © 2025 Ginger & Co. All rights reserved.

---

**🎉 Your admin panel is ready to use!**

Login at `/admin` and start managing your website content.
