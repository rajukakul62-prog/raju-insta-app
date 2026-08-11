window.addEventListener('DOMContentLoaded', () => {
    let masterLocked = localStorage.getItem('raju_master_lock') === 'true';
    if (masterLocked) {
        document.body.innerHTML = `
            <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:100vh; background:#111; color:#ff0055; text-align:center; padding:20px; font-family:sans-serif;">
                <h1 style="font-size:26px; margin-bottom:10px;">🚫 Service is down!</h1>
                <p style="font-size:15px; color:#fff; background:#222; padding:15px; border-radius:10px; border:1px solid #ff0055; max-width:350px; line-height: 1.5; margin-bottom: 20px;">
                    ⚠️ This system has been shut down by Raju Rangdar Chauhan!<br><br>
                    📞 Contact: <a href="tel:7779842120" style="color:#0095f6; font-weight:bold; text-decoration:none;">7779842120</a>
                </p>
                <div style="background:#1a1a1a; padding:15px; border-radius:10px; border:1px solid #444;">
                    <input type="password" id="unlock-pass-input" placeholder="Enter the master password" style="padding:8px; background:#222; color:#fff; border:1px solid #555; border-radius:5px; width:190px; text-align:center; margin-right:5px;">
                    <button onclick="unlockRajuSystem()" style="padding:8px 15px; background:#0095f6; color:#fff; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">Turn on</button>
                </div>
            </div>
        `;
        return;
    }

    let currentUser = localStorage.getItem('raju_app_user');
    
    if (!currentUser) {
        let overlay = document.createElement('div');
        overlay.id = 'raju-login-overlay';
        overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:#000; z-index:999999; display:flex; justify-content:center; align-items:center; font-family:sans-serif;";
        overlay.innerHTML = `
            <div style="background:#111; padding:25px; border-radius:15px; width:320px; text-align:center; border:1px solid #333; box-shadow: 0 8px 20px rgba(0,0,0,0.8);">
                <h3 style="color:#0095f6; font-size: 14px; margin-bottom:5px;">🌟 स्वागत है राजू रंगदार चौहान जी का ऐप में 🌟</h3>
                <h2 style="color:#ff0055; margin-bottom:20px; font-size:20px;">Raju Instagram Pro</h2>
                <input type="text" id="reg-name" placeholder="Full name" style="width:100%; margin-bottom:10px; padding:10px; background:#222; color:#fff; border:1px solid #444; border-radius:5px; box-sizing:border-box;">
                <input type="email" id="reg-email" placeholder="Email id" style="width:100%; margin-bottom:10px; padding:10px; background:#222; color:#fff; border:1px solid #444; border-radius:5px; box-sizing:border-box;">
                <input type="tel" id="reg-phone" placeholder="Mobile number" style="width:100%; margin-bottom:10px; padding:10px; background:#222; color:#fff; border:1px solid #444; border-radius:5px; box-sizing:border-box;">
                <input type="password" id="reg-pass" placeholder="Create secret password" style="width:100%; margin-bottom:20px; padding:10px; background:#222; color:#fff; border:1px solid #444; border-radius:5px; box-sizing:border-box;">
                <button onclick="registerRajuUser()" style="width:100%; padding:12px; background:#ff0055; color:white; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">Create and save account</button>
            </div>
        `;
        document.body.appendChild(overlay);
    } else {
        checkOwnerAccess();
    }
});

function registerRajuUser() {
    let name = document.getElementById('reg-name').value.trim();
    let email = document.getElementById('reg-email').value.trim();
    let phone = document.getElementById('reg-phone').value.trim();
    let pass = document.getElementById('reg-pass').value.trim();

    if(!name || !email || !phone || !pass) {
        alert("भाई, कृपया सभी डिटेल्स भरें!");
        return;
    }
    localStorage.setItem('raju_app_user', name);
    alert("अकाउंट सफलतापूर्वक बन गया है!");
    location.reload();
}

function unlockRajuSystem() {
    let val = document.getElementById('unlock-pass-input').value.trim();
    if (val === 'RAJU1234') {
        localStorage.setItem('raju_master_lock', 'false');
        alert('🟢 सिस्टम फिर से चालू हो गया है!');
        location.reload();
    } else {
        alert('❌ गलत मास्टर पासवर्ड!');
    }
}

function checkOwnerAccess() {
    let isOwner = localStorage.getItem('raju_is_owner') === 'true';

    if (!isOwner) {
        let adminTrigger = document.createElement('div');
        adminTrigger.innerHTML = "🔑";
        adminTrigger.style.cssText = "position:fixed; bottom:65px; right:15px; background:#333; color:#fff; padding:8px 12px; border-radius:20px; cursor:pointer; font-weight:bold; z-index:99999; font-size: 14px; border: 1px solid #555;";
        adminTrigger.title = "Admin Owner Login";
        
        adminTrigger.onclick = () => {
            let adminPass = prompt("मास्टर एडमिन पासवर्ड डालें:");
            if (adminPass !== null && adminPass.trim() === "RAJU1234") {
                localStorage.setItem('raju_is_owner', 'true');
                alert("👑 बधाई हो भाई! ओनर एक्सेस मिल गया है।");
                location.reload();
            } else if (adminPass !== null) {
                alert("❌ गलत एडमिन पासवर्ड!");
            }
        };
        document.body.appendChild(adminTrigger);
    } else {
        let btn = document.createElement('div');
        btn.id = "raju-admin-btn";
        btn.innerHTML = "🛡️ Master";
        btn.style.cssText = "position:fixed; bottom:65px; right:15px; background:#ff0055; color:#fff; padding:10px 15px; border-radius:20px; cursor:pointer; font-weight:bold; z-index:99999; box-shadow: 0 4px 10px rgba(0,0,0,0.5); font-size: 12px;";
        
        btn.onclick = () => {
            let isLocked = localStorage.getItem('raju_master_lock') === 'true';
            let newStatus = !isLocked;
            localStorage.setItem('raju_master_lock', newStatus);
            
            if (newStatus) {
                alert("🔴 राजू रंगदार चौहान द्वारा सिस्टम बंद कर दिया गया है!");
            } else {
                alert("🟢 राजू रंगदार चौहान द्वारा सिस्टम चालू कर दिया गया है!");
            }
            location.reload();
        };
        document.body.appendChild(btn);
    }
}
