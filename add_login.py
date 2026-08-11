with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

login_code = '''<script>
if (!localStorage.getItem('raju_logged_in')) {
    document.write(`
        <div style="background:#000; color:#fff; height:100vh; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:20px; text-align:center; font-family:sans-serif;">
            <h2>Raju Instagram Pro - Login</h2>
            <input type="password" id="pass" placeholder="Enter Password" style="padding:10px; border-radius:5px; border:1px solid #444; background:#222; color:#fff; margin:10px; width:250px;">
            <br>
            <button onclick="if(document.getElementById('pass').value === 'RAJU1234') { localStorage.setItem('raju_logged_in', 'true'); location.reload(); } else { alert('गलत पासवर्ड!'); }" style="padding:10px 20px; background:#0095f6; color:white; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">Login</button>
        </div>
    `);
    throw new Error("Stop execution");
}
</script>
'''

if 'raju_logged_in' not in content:
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(login_code + content)
    print("सफलतापूर्वक लॉगिन सिस्टम जुड़ गया है!")
else:
    print("लॉगिन सिस्टम पहले से मौजूद है!")
