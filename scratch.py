import os
import re

with open('/Users/mohammedkareemulla/Desktop/Google/review-booster/admin.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Title
content = content.replace('<title>ReviewBoost CMS — Manage Reviews</title>', '<title>ReviewBoost Client CMS</title>')

# 2. Remove Master Admin Stuff
# CSS
content = re.sub(r'/\* Client Grid \*/.*?client-card-del:hover\{color:var\(--danger\)\}', '', content, flags=re.DOTALL)

# HTML - Your Clients
content = re.sub(r'<!-- CLIENT SELECTOR -->.*?(<div class="biz">)', r'\1', content, flags=re.DOTALL)

# HTML - Add Client Modal
content = re.sub(r'<!-- ADD CLIENT MODAL -->.*?</div>\s*</div>\s*</div>', '', content, flags=re.DOTALL)

# JS - Client management
content = re.sub(r'// ---- CLIENT MANAGEMENT ----.*?(?=// ---- INIT ----)', '', content, flags=re.DOTALL)

# 3. Smart Slug Detection
smart_slug_js = """
    function getClientSlug() {
      const match = window.location.pathname.match(/\\/kareem\\/([^\\/]+)/);
      return match ? match[1] : 'sushma';
    }
    const CLIENT_SLUG = getClientSlug();
    let activeClient = CLIENT_SLUG;
"""
content = re.sub(r'const CRED = \{ user: \'admin\', pass: \'kareem@123\' \};', smart_slug_js.strip(), content)

# 4. Update Login
# Remove username input
content = re.sub(r'<div class="fg"><label>Username</label><input type="text" id="loginUser".*?</div>\s*', '', content)
# Change header
content = content.replace('<h1 class="login-title">ReviewBoost CMS</h1>', '<h1 class="login-title">Client CMS Login</h1>')

# Update JS functions
dologin_new = """function doLogin() {
      const pass = document.getElementById('loginPass').value;
      const clients = JSON.parse(localStorage.getItem('rb_clients')) || [];
      const client = clients.find(c => c.slug === CLIENT_SLUG && c.password === pass);
      if (client) {
        localStorage.setItem('rb_client_auth_' + CLIENT_SLUG, 'true');
        populateBiz(client);
        document.getElementById('loginErr').classList.remove('show');
        showDash();
      } else {
        const err = document.getElementById('loginErr');
        err.classList.remove('show');
        void err.offsetHeight;
        err.classList.add('show');
      }
    }"""
content = re.sub(r'function doLogin\(\) \{.*?\}', dologin_new, content, flags=re.DOTALL, count=1)

checkauth_new = """function checkAuth() {
      if (localStorage.getItem('rb_client_auth_' + CLIENT_SLUG) === 'true') {
        const clients = JSON.parse(localStorage.getItem('rb_clients')) || [];
        const client = clients.find(c => c.slug === CLIENT_SLUG);
        if (client) populateBiz(client);
        showDash();
      }
    }"""
content = re.sub(r'function checkAuth\(\) \{.*?\}', checkauth_new, content, flags=re.DOTALL, count=1)

dologout_new = """function doLogout() {
      localStorage.removeItem('rb_client_auth_' + CLIENT_SLUG);
      document.getElementById('dash').style.display = 'none';
      document.getElementById('loginPage').style.display = 'flex';
      document.getElementById('loginPass').value = '';
    }"""
content = re.sub(r'function doLogout\(\) \{.*?\}', dologout_new, content, flags=re.DOTALL, count=1)

# Remove renderClients() from showDash()
content = content.replace('renderClients();', '')
content = content.replace("document.getElementById('loginUser').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('loginPass').focus(); });", "")
content = content.replace("document.getElementById('loginUser').value = '';", "")

# 5. Data Functions
# Data Functions: Ensure getData, saveData, getEData, saveEData use CLIENT_SLUG directly
def repl_data_fn(m):
    return m.group(0).replace("activeClient === 'sushma' ? LS_KEY : 'rb_all_reviews_' + activeClient", "'rb_all_reviews_' + CLIENT_SLUG") \
                     .replace("activeClient === 'sushma' ? LS_KEY_SYNC : 'rb_custom_templates_' + activeClient", "'rb_custom_templates_' + CLIENT_SLUG") \
                     .replace("activeClient === 'sushma' ? ELS_KEY : 'rb_existing_reviews_' + activeClient", "'rb_existing_reviews_' + CLIENT_SLUG") \
                     .replace("activeClient === 'sushma' ? EDEFAULTS : []", "[]")

content = re.sub(r'function initEData\(\).*?\}', repl_data_fn, content, flags=re.DOTALL)
content = re.sub(r'function getEData\(\).*?\}', repl_data_fn, content, flags=re.DOTALL)
content = re.sub(r'function saveEData\(data\).*?\}', repl_data_fn, content, flags=re.DOTALL)
content = re.sub(r'function initData\(\).*?\}', repl_data_fn, content, flags=re.DOTALL)
content = re.sub(r'function getData\(\).*?\}', repl_data_fn, content, flags=re.DOTALL)
content = re.sub(r'function saveData\(data\).*?\}', repl_data_fn, content, flags=re.DOTALL)

populatebiz = """
    function populateBiz(client) {
      const bizAv = document.querySelector('.biz-av');
      const bizH2 = document.querySelector('.biz-info h2');
      const bizP = document.querySelector('.biz-info p');
      const bizA = document.querySelector('.biz-info a');
      if(bizAv) bizAv.textContent = client.name.charAt(0).toUpperCase();
      if(bizH2) bizH2.textContent = client.name;
      if(bizP) bizP.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ' + client.location;
      if(bizA) bizA.href = 'kareem/' + client.slug + '/';
    }
"""

content = content.replace('// ---- INIT ----', populatebiz + '\\n    // ---- INIT ----')

sushma_dir = '/Users/mohammedkareemulla/Desktop/Google/review-booster/kareem/sushma'
manasa_dir = '/Users/mohammedkareemulla/Desktop/Google/review-booster/kareem/manasa'

os.makedirs(sushma_dir, exist_ok=True)
os.makedirs(manasa_dir, exist_ok=True)

with open(os.path.join(sushma_dir, 'cms.html'), 'w', encoding='utf-8') as f:
    f.write(content)

with open(os.path.join(manasa_dir, 'cms.html'), 'w', encoding='utf-8') as f:
    f.write(content)

print("Done")
