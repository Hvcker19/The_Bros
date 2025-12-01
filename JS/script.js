
    const STORAGE_KEY = 'bro_team_profiles';
    const profileNames = ['jethro', 'weljun', 'yvan', 'bonn', 'rony', 'elvin'];
    let profileData = {};
    let isEditing = {};

    // Initialize editing state
    profileNames.forEach(name => {
      isEditing[name] = false;
    });

    // Load data on page load
    function loadAllProfiles() {
      try {
        const stored = window.storage?.get(STORAGE_KEY);
        if (stored?.value) {
          profileData = JSON.parse(stored.value);
        } else {
          initializeDefaultProfiles();
        }
        displayAllProfiles();
      } catch (error) {
        console.error('Error loading profiles:', error);
        initializeDefaultProfiles();
      }
    }

    // Initialize with default values from HTML
    function initializeDefaultProfiles() {
      profileNames.forEach(name => {
        profileData[name] = {
          fullname: document.getElementById(`${name}-fullname`)?.textContent || name,
          age: document.getElementById(`${name}-age`)?.textContent || '--',
          contact: document.getElementById(`${name}-contact`)?.textContent || '--',
          bio: document.getElementById(`${name}-bio`)?.textContent || 'Add your bio here...'
        };
      });
      saveAllProfiles();
    }

    // Display all profiles
    function displayAllProfiles() {
      profileNames.forEach(name => {
        if (profileData[name]) {
          document.getElementById(`${name}-fullname`).textContent = profileData[name].fullname;
          document.getElementById(`${name}-age`).textContent = profileData[name].age;
          document.getElementById(`${name}-contact`).textContent = profileData[name].contact;
          document.getElementById(`${name}-bio`).textContent = profileData[name].bio;
        }
      });
    }

    // Save all profiles to storage
    function saveAllProfiles() {
      try {
        window.storage?.set(STORAGE_KEY, JSON.stringify(profileData));
      } catch (error) {
        console.error('Error saving profiles:', error);
      }
    }

    // Toggle edit mode
    function toggleEdit(name, event) {
      const btn = event.target;
      
      if (!isEditing[name]) {
        // Enter edit mode
        const fullnameEl = document.getElementById(`${name}-fullname`);
        const ageEl = document.getElementById(`${name}-age`);
        const contactEl = document.getElementById(`${name}-contact`);
        const bioEl = document.getElementById(`${name}-bio`);

        fullnameEl.innerHTML = `<input type="text" class="edit-input" id="${name}-fullname-input" value="${profileData[name].fullname}">`;
        ageEl.innerHTML = `<input type="text" class="edit-input" id="${name}-age-input" value="${profileData[name].age}">`;
        contactEl.innerHTML = `<input type="text" class="edit-input" id="${name}-contact-input" value="${profileData[name].contact}">`;
        bioEl.innerHTML = `<textarea class="edit-input" id="${name}-bio-input">${profileData[name].bio}</textarea>`;

        btn.textContent = '✓ Save Profile';
        btn.style.background = 'rgba(100, 200, 100, 0.3)';
        isEditing[name] = true;
      } else {
        // Save and exit edit mode
        profileData[name].fullname = document.getElementById(`${name}-fullname-input`).value || '--';
        profileData[name].age = document.getElementById(`${name}-age-input`).value || '--';
        profileData[name].contact = document.getElementById(`${name}-contact-input`).value || '--';
        profileData[name].bio = document.getElementById(`${name}-bio-input`).value || 'Add your bio here...';

        // Save to storage
        saveAllProfiles();

        // Update display
        displayAllProfiles();

        btn.textContent = '✎ Edit Profile';
        btn.style.background = 'rgba(255,255,255,0.2)';
        isEditing[name] = false;

        // Show save notification
        const notice = document.getElementById(`${name}-notice`);
        if (notice) {
          notice.classList.add('show');
          setTimeout(() => notice.classList.remove('show'), 2000);
        }
      }
    }

    function showProfile(name) {
      document.getElementById('main-page').style.display = 'none';
      document.getElementById(name).style.display = 'block';
    }

    function backToMain() {
      const profiles = document.querySelectorAll('.profile');
      profiles.forEach(p => p.style.display = 'none');
      document.getElementById('main-page').style.display = 'flex';
    }

    // Load profiles when page loads
    document.addEventListener('DOMContentLoaded', loadAllProfiles);