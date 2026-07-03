// MacOS.js - Complete macOS Clone in Pure JavaScript (Zero HTML)
// Created by Asanali - https://github.com/asanaliiii/macOS
(function () {
  'use strict';

  // --- 0. Enforce UTF-8 Coding ---
  if (!document.querySelector('meta[charset]')) {
    const meta = document.createElement('meta');
    meta.setAttribute('charset', 'UTF-8');
    document.head.insertBefore(meta, document.head.firstChild);
  }

  // --- 1. Virtual File System Setup ---
  const fs = {
    root: {
      "Documents": {
        "readme.txt": "Welcome to MacOS.js! Built entirely using pure JavaScript.",
        "app.js": "console.log('Running on MacOS.js browser engine.');"
      },
      "Downloads": {},
      "Desktop": {}
    }
  };
  let currentPath = ["root"];
  const windowRegistry = {};

  // --- 2. Global Document Styling ---
  Object.assign(document.documentElement.style, {
    margin: '0', padding: '0', width: '100%', height: '100%', overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  });
  Object.assign(document.body.style, {
    margin: '0', width: '100%', height: '100%',
    backgroundImage: 'url("https://raw.githubusercontent.com/asanaliiii/macOS/main/wallpaper.jpg")', // Custom fallback or external target from github repo
    backgroundSize: 'cover', backgroundPosition: 'center', userSelect: 'none', backgroundColor: '#1e1e24'
  });
  // Alternative high-quality macOS Sonoma style online asset
  document.body.style.backgroundImage = 'url("https://images.hdqwalls.com/download/macos-sonoma-light-5k-sg-2560x1440.jpg")';

  // --- 3. App Metadata & Realistic macOS Design Icons (Inspired by macosicons.com structures) ---
  const apps = {
    finder: {
      id: 'finder', name: 'Finder',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="url(#finderGrad)"/><linearGradient id="finderGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#73CFFF"/><stop offset="100%" stop-color="#005CAF"/></linearGradient><path d="M10 14c0-2.2 1.8-4 4-4h18v44H14c-2.2 0-4-1.8-4-4V14z" fill="#0091FF"/><path d="M32 10h18c2.2 0 4 1.8 4 4v26c0 2.2-1.8 4-4 4H32V10z" fill="#0077E6"/><path d="M24 26c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5zm16 0c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5z" fill="#002452"/><path d="M18 43c5 5 13 5 28 0" fill="none" stroke="#002452" stroke-width="3.5" stroke-linecap="round"/></svg>`,
      action: openFinder
    },
    safari: {
      id: 'safari', name: 'Safari',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#FFF"/><circle cx="32" cy="32" r="26" fill="url(#safariGrad)"/><linearGradient id="safariGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00C6FF"/><stop offset="100%" stop-color="#0072FF"/></linearGradient><circle cx="32" cy="32" r="23" fill="none" stroke="#FFF" stroke-width="1.5"/><path d="M42 22L35 35L22 42L29 29L42 22Z" fill="#FF3B30"/><path d="M22 42L29 29L35 35L22 42Z" fill="#E5E5EA"/></svg>`,
      action: openSafari
    },
    notes: {
      id: 'notes', name: 'Notes',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="url(#notesGrad)"/><linearGradient id="notesGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFDF6D"/><stop offset="100%" stop-color="#F3B000"/></linearGradient><path d="M10 10h44v8H10z" fill="#E5A900"/><line x1="16" y1="26" x2="48" y2="26" stroke="#5C4300" stroke-width="2.5" stroke-linecap="round"/><line x1="16" y1="36" x2="48" y2="36" stroke="#5C4300" stroke-width="2.5" stroke-linecap="round"/><line x1="16" y1="46" x2="36" y2="46" stroke="#5C4300" stroke-width="2.5" stroke-linecap="round"/></svg>`,
      action: () => openNotes()
    },
    terminal: {
      id: 'terminal', name: 'Terminal',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#1C1C1E" stroke="#3A3A3C" stroke-width="1.5"/><path d="M14 18L24 25L14 32" fill="none" stroke="#30D158" stroke-width="3" stroke-linecap="round"/><line x1="26" y1="32" x2="44" y2="32" stroke="#30D158" stroke-width="3" stroke-linecap="round"/></svg>`,
      action: openTerminal
    },
    vscode: {
      id: 'vscode', name: 'VS Code',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#2C2C2C"/><path d="M48 14L16 30L44 46L54 40V20L48 14Z" fill="#007ACC"/><path d="M16 30L44 20V44L16 30Z" fill="#1E1E1E"/><path d="M44 20L54 26V38L44 44V20Z" fill="#0066B3"/></svg>`,
      action: openVSCode
    },
    visualstudio: {
      id: 'visualstudio', name: 'Visual Studio',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#3E2723"/><path d="M12 20L42 10L52 16V48L42 54L12 44V20Z" fill="#5C2D91"/><path d="M42 10L12 32L42 54V10Z" fill="#7B46A2"/></svg>`,
      action: () => openWebPage('Visual Studio', 'https://visualstudio.microsoft.com')
    },
    desmos: {
      id: 'desmos', name: 'Desmos 3D',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#1A365D"/><circle cx="32" cy="32" r="20" fill="none" stroke="#E2E8F0" stroke-width="2"/><path d="M20 32C20 20 44 20 44 32C44 44 20 44 20 32Z" fill="none" stroke="#ED8936" stroke-width="3"/></svg>`,
      action: openDesmos
    },
    iina: {
      id: 'iina', name: 'IINA Player',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#3A3A3C"/><path d="M22 16V48L46 32L22 16Z" fill="#FF9500"/></svg>`,
      action: () => openWebPage('IINA Player', 'https://iina.io')
    },
    appstore: {
      id: 'appstore', name: 'App Store',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="url(#appstoreGrad)"/><linearGradient id="appstoreGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34AADC"/><stop offset="100%" stop-color="#007AFF"/></linearGradient><path d="M32 12L16 44M32 12L48 44M14 36H50" stroke="#FFF" stroke-width="4" stroke-linecap="round"/></svg>`,
      action: () => openWebPage('App Store', 'https://www.apple.com/app-store/')
    },
    settings: {
      id: 'settings', name: 'Settings',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#8E8E93"/><circle cx="32" cy="32" r="14" fill="#AEAEB2"/><circle cx="32" cy="32" r="8" fill="#8E8E93"/></svg>`,
      action: openSettings
    },
    github: {
      id: 'github', name: 'GitHub',
      icon: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="15" fill="#24292E"/><path d="M32 10C19.8 10 10 19.8 10 32C10 41.8 16.3 50.1 25.1 53C26.2 53.2 26.6 52.5 26.6 51.9V47.8C20.5 49.1 19.2 44.9 19.2 44.9C18.2 42.4 16.7 41.7 16.7 41.7C14.7 40.3 16.9 40.3 16.9 40.3C19.1 40.5 20.3 42.6 20.3 42.6C22.3 46 25.5 45 26.8 44.4C27 43 27.6 42 28.2 41.4C23.3 40.9 18.2 39 18.2 30.5C18.2 28.1 19.1 26.1 20.5 24.5C20.3 23.9 19.5 21.7 20.7 18.8C20.7 18.8 22.5 18.2 26.6 21C28.3 20.5 30.1 20.3 32 20.3C33.9 20.3 35.7 20.5 37.4 21C41.5 18.2 43.3 18.8 43.3 18.8C44.5 21.7 43.7 23.9 43.5 24.5C44.9 26.1 45.8 28.1 45.8 30.5C45.8 39.1 40.7 40.9 35.8 41.4C36.6 42.1 37.3 43.5 37.3 45.7V51.9C37.3 52.5 37.7 53.2 38.8 53C47.7 50.1 54 41.8 54 32C54 19.8 44.2 10 32 10Z" fill="#FFF"/></svg>`,
      action: () => window.open('https://github.com/asanaliiii/macOS', '_blank')
    }
  };

  const folderIcon = `<svg viewBox="0 0 64 64" width="40" height="40"><path d="M6 14c0-2.2 1.8-4 4-4h14l4 6h26c2.2 0 4 1.8 4 4v26c0 2.2-1.8 4-4 4H10c-2.2 0-4-1.8-4-4V14z" fill="#0091FF"/></svg>`;
  const fileIcon = `<svg viewBox="0 0 64 64" width="40" height="40"><path d="M14 10h24l12 12v32c0 2.2-1.8 4-4 4H14c-2.2 0-4-1.8-4-4V14c0-2.2 1.8-4 4-4z" fill="#FFF" stroke="#A2A2A2" stroke-width="2"/><path d="M38 10v12h12L38 10z" fill="#A2A2A2"/></svg>`;

  // --- 4. Component: MenuBar ---
  const menuBar = document.createElement('div');
  Object.assign(menuBar.style, {
    position: 'fixed', top: '0', left: '0', width: '100%', height: '24px',
    backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(25px)', webkitBackdropFilter: 'blur(25px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)', display: 'flex',
    justifyContent: 'space-between', alignItems: 'center', padding: '0 15px',
    boxSizing: 'border-box', color: '#fff', fontSize: '13px', fontWeight: '500', zIndex: '9999'
  });

  const leftMenu = document.createElement('div');
  leftMenu.style.display = 'flex'; leftMenu.style.gap = '15px'; leftMenu.style.alignItems = 'center';
  
  const appleBtn = document.createElement('span');
  appleBtn.textContent = ''; appleBtn.style.fontSize = '16px'; appleBtn.style.cursor = 'pointer';
  
  const mainSystemLabel = document.createElement('b');
  mainSystemLabel.textContent = 'JavaScript'; mainSystemLabel.style.cursor = 'pointer';

  leftMenu.appendChild(appleBtn); leftMenu.appendChild(mainSystemLabel);
  ['File', 'Edit', 'View', 'Go', 'Window', 'Help'].forEach(text => {
    const item = document.createElement('span');
    item.textContent = text; item.style.cursor = 'pointer';
    leftMenu.appendChild(item);
  });

  const rightMenu = document.createElement('div');
  const timeEl = document.createElement('span');
  rightMenu.appendChild(timeEl);
  menuBar.appendChild(leftMenu); menuBar.appendChild(rightMenu);
  document.body.appendChild(menuBar);

  function updateTime() {
    const now = new Date();
    timeEl.textContent = now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + 
                         now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  setInterval(updateTime, 1000); updateTime();

  // --- 5. Launchpad Component (Start Menu) ---
  const launchpad = document.createElement('div');
  Object.assign(launchpad.style, {
    position: 'fixed', top: '24px', left: '0', width: '100%', height: 'calc(100% - 24px)',
    backgroundColor: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(35px)', webkitBackdropFilter: 'blur(35px)',
    zIndex: '9990', display: 'none', flexDirection: 'column', alignItems: 'center', padding: '60px 40px', boxSizing: 'border-box',
    opacity: '0', transition: 'opacity 0.25s ease'
  });

  const searchBar = document.createElement('input');
  searchBar.placeholder = 'Search';
  Object.assign(searchBar.style, {
    width: '260px', padding: '6px 12px', borderRadius: '8px', border: 'none',
    backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', textAlign: 'center', outline: 'none', marginBottom: '4px'
  });
  launchpad.appendChild(searchBar);

  const appsGrid = document.createElement('div');
  Object.assign(appsGrid.style, {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '35px',
    width: '80%', maxWidth: '900px', marginTop: '40px'
  });

  for (let key in apps) {
    const target = apps[key];
    const appEl = document.createElement('div');
    Object.assign(appEl.style, { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: '#fff', fontSize: '13px' });
    
    const iconContainer = document.createElement('div');
    iconContainer.style.width = '60px'; iconContainer.style.height = '60px';
    iconContainer.innerHTML = target.icon;
    
    const label = document.createElement('span');
    label.textContent = target.name; label.style.marginTop = '8px';

    appEl.appendChild(iconContainer); appEl.appendChild(label);
    appEl.onclick = () => {
      toggleLaunchpad();
      target.action();
    };
    appsGrid.appendChild(appEl);
  }
  launchpad.appendChild(appsGrid);
  document.body.appendChild(launchpad);

  function toggleLaunchpad() {
    if (launchpad.style.display === 'none') {
      launchpad.style.display = 'flex';
      setTimeout(() => { launchpad.style.opacity = '1'; }, 10);
    } else {
      launchpad.style.opacity = '0';
      setTimeout(() => { launchpad.style.display = 'none'; }, 250);
    }
  }
  appleBtn.onclick = toggleLaunchpad;

  // --- 6. Window Manager Engine ---
  let zIndexCounter = 100;
  function createSystemWindow(id, title, width, height, callback) {
    if (windowRegistry[id]) {
      const liveWin = windowRegistry[id];
      if (liveWin.style.display === 'none') {
        liveWin.style.display = 'flex';
        liveWin.style.transform = 'scale(1)';
        liveWin.style.opacity = '1';
      }
      liveWin.style.zIndex = ++zIndexCounter;
      return;
    }

    const win = document.createElement('div');
    win.id = `window-${id}`;
    let maximized = false;
    let rX, rY, rW, rH;

    Object.assign(win.style, {
      position: 'absolute', top: '100px', left: '160px', width: width + 'px', height: height + 'px',
      backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
      border: '1px solid rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', overflow: 'hidden',
      zIndex: ++zIndexCounter, transition: 'transform 0.2s ease, opacity 0.2s ease'
    });
    win.addEventListener('mousedown', () => win.style.zIndex = ++zIndexCounter);

    const titleBar = document.createElement('div');
    Object.assign(titleBar.style, {
      height: '32px', backgroundColor: '#f0f0f3', borderBottom: '1px solid #dcdcdF',
      display: 'flex', alignItems: 'center', padding: '0 12px', position: 'relative'
    });

    const trafficLights = document.createElement('div');
    trafficLights.style.display = 'flex'; trafficLights.style.gap = '8px';

    const createLight = (color) => {
      const circle = document.createElement('div');
      Object.assign(circle.style, { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: color, cursor: 'pointer' });
      return circle;
    };

    const cBtn = createLight('#ff5f56');
    const mBtn = createLight('#ffbd2e');
    const fBtn = createLight('#27c93f');

    cBtn.onclick = () => { win.remove(); delete windowRegistry[id]; updateStatusIndicator(id, false); };
    mBtn.onclick = () => {
      win.style.transform = 'scale(0.4) translateY(600px)';
      win.style.opacity = '0';
      setTimeout(() => { win.style.display = 'none'; }, 200);
    };
    fBtn.onclick = () => {
      if (!maximized) {
        rX = win.style.left; rY = win.style.top; rW = win.style.width; rH = win.style.height;
        Object.assign(win.style, { left: '0px', top: '24px', width: '100%', height: 'calc(100% - 24px)', borderRadius: '0px' });
        maximized = true;
      } else {
        Object.assign(win.style, { left: rX, top: rY, width: rW, height: rH, borderRadius: '12px' });
        maximized = false;
      }
    };

    trafficLights.appendChild(cBtn); trafficLights.appendChild(mBtn); trafficLights.appendChild(fBtn);
    titleBar.appendChild(trafficLights);

    const titleText = document.createElement('div');
    titleText.textContent = title;
    Object.assign(titleText.style, { position: 'absolute', left: '50%', transform: 'translateX(-50%)', fontSize: '13px', color: '#3a3a3c', fontWeight: '600' });
    titleBar.appendChild(titleText);
    win.appendChild(titleBar);

    const bodyContainer = document.createElement('div');
    Object.assign(bodyContainer.style, { flex: '1', display: 'flex', flexDirection: 'column', overflow: 'auto', backgroundColor: '#fff' });
    win.appendChild(bodyContainer);

    let dragging = false, xOffset, yOffset;
    titleBar.onmousedown = (e) => {
      if (e.target === cBtn || e.target === mBtn || e.target === fBtn || maximized) return;
      dragging = true; xOffset = e.clientX - win.offsetLeft; yOffset = e.clientY - win.offsetTop;
    };
    document.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      win.style.left = (e.clientX - xOffset) + 'px';
      win.style.top = Math.max(24, e.clientY - yOffset) + 'px';
    });
    document.addEventListener('mouseup', () => dragging = false);

    document.body.appendChild(win);
    windowRegistry[id] = win;
    updateStatusIndicator(id, true);
    callback(bodyContainer);
  }

  function updateStatusIndicator(id, isWorking) {
    const dot = document.getElementById(`indicator-${id}`);
    if (dot) dot.style.opacity = isWorking ? '1' : '0';
  }

  // --- 7. Native Software Implementations ---

  // 7.1 Finder Emulator
  function openFinder() {
    createSystemWindow('finder', 'Finder', 600, 400, (view) => {
      view.style.flexDirection = 'row';
      const side = document.createElement('div');
      Object.assign(side.style, { width: '150px', backgroundColor: '#f2f2f7', borderRight: '1px solid #d1d1d6', padding: '12px', boxSizing: 'border-box', fontSize: '13px' });
      side.innerHTML = `<div style="font-weight:600; color:#8e8e93; margin-bottom:10px;">Favorites</div>
                        <div style="padding:6px 10px; background:#e5e5ea; border-radius:8px; font-weight:500; cursor:pointer;">🏠 Root Dir</div>`;
      
      const mainGrid = document.createElement('div');
      Object.assign(mainGrid.style, { flex: '1', padding: '20px', display: 'flex', gap: '24px', flexWrap: 'wrap', alignContent: 'flex-start' });

      function render() {
        mainGrid.innerHTML = '';
        let targetDir = fs;
        currentPath.forEach(step => targetDir = targetDir[step]);

        for (let name in targetDir) {
          const block = document.createElement('div');
          Object.assign(block.style, { width: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontSize: '12px', cursor: 'pointer' });
          const isDir = typeof targetDir[name] === 'object';
          block.innerHTML = isDir ? folderIcon : fileIcon;

          const nameTag = document.createElement('span');
          nameTag.textContent = name; nameTag.style.marginTop = '6px'; nameTag.style.wordBreak = 'break-word';
          block.appendChild(nameTag);

          block.ondblclick = () => {
            if (isDir) { currentPath.push(name); render(); } 
            else { openNotes(name, targetDir[name]); }
          };
          mainGrid.appendChild(block);
        }
      }
      view.appendChild(side); view.appendChild(mainGrid);
      render();
    });
  }

  // 7.2 Notes Text Processor
  function openNotes(docName = "untitled.txt", docBody = "") {
    createSystemWindow('notes', 'Notes', 450, 350, (view) => {
      const topBar = document.createElement('div');
      Object.assign(topBar.style, { height: '36px', backgroundColor: '#f8f9fa', borderBottom: '1px solid #e5e5ea', display: 'flex', alignItems: 'center', padding: '0 10px', gap: '10px' });
      
      const inputTitle = document.createElement('input'); inputTitle.value = docName;
      Object.assign(inputTitle.style, { border: '1px solid #c7c7cc', borderRadius: '6px', padding: '4px 8px', fontSize: '12px', flex: '1' });
      
      const saveAction = document.createElement('button'); saveAction.textContent = 'Save File';
      Object.assign(saveAction.style, { backgroundColor: '#007aff', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 12px', fontSize: '12px', cursor: 'pointer' });
      
      topBar.appendChild(inputTitle); topBar.appendChild(saveAction); view.appendChild(topBar);

      const area = document.createElement('textarea');
      Object.assign(area.style, { flex: '1', width: '100%', border: 'none', resize: 'none', padding: '12px', boxSizing: 'border-box', fontSize: '14px', outline: 'none', backgroundColor: '#fffbe6' });
      area.value = docBody; view.appendChild(area);

      saveAction.onclick = () => {
        let directory = fs; currentPath.forEach(step => directory = directory[step]);
        directory[inputTitle.value] = area.value;
        alert(`Saved "${inputTitle.value}" successfully inside Virtual Directory.`);
      };
    });
  }

  // 7.3 Terminal Application Engine
  function openTerminal() {
    createSystemWindow('terminal', 'Terminal', 550, 350, (view) => {
      Object.assign(view.style, { backgroundColor: '#000000', color: '#30D158', padding: '12px', fontFamily: 'monospace', fontSize: '13px' });
      const consoleLog = document.createElement('div');
      consoleLog.innerHTML = '<div>Core bash simulator running under MacOS.js architecture. Type "help".</div>';
      view.appendChild(consoleLog);

      const commandRow = document.createElement('div');
      commandRow.style.display = 'flex'; commandRow.innerHTML = '<span style="color:#ff2d55; margin-right:6px;">asanali@macOS-js ~ %</span>';
      
      const cmdInput = document.createElement('input');
      Object.assign(cmdInput.style, { flex: '1', backgroundColor: 'transparent', border: 'none', color: '#fff', outline: 'none', fontFamily: 'inherit', fontSize: 'inherit' });
      commandRow.appendChild(cmdInput); view.appendChild(commandRow);

      cmdInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          const rawLine = cmdInput.value.trim();
          consoleLog.innerHTML += `<div><span style="color:#ff2d55;">asanali@macOS-js ~ %</span> ${rawLine}</div>`;
          const segments = rawLine.split(' '); const baseCmd = segments[0].toLowerCase();

          let node = fs; currentPath.forEach(step => node = node[step]);

          if (baseCmd === 'help') consoleLog.innerHTML += '<div>Commands: help, ls, clear, cat [file], mkdir [folder]</div>';
          else if (baseCmd === 'ls') consoleLog.innerHTML += `<div>${Object.keys(node).join(' &nbsp;&nbsp;&nbsp; ')}</div>`;
          else if (baseCmd === 'clear') consoleLog.innerHTML = '';
          else if (baseCmd === 'mkdir' && segments[1]) { node[segments[1]] = {}; consoleLog.innerHTML += `<div>Created folder "${segments[1]}".</div>`; }
          else if (baseCmd === 'cat' && node[segments[1]]) consoleLog.innerHTML += `<div>${node[segments[1]]}</div>`;
          else if (rawLine !== '') consoleLog.innerHTML += `<div>shell: command not found: ${baseCmd}</div>`;
          
          cmdInput.value = ''; view.scrollTop = view.scrollHeight;
        }
      };
      view.onclick = () => cmdInput.focus();
      cmdInput.focus();
    });
  }

  // 7.4 VS Code IDE Instance
  function openVSCode() {
    createSystemWindow('vscode', 'Visual Studio Code', 750, 480, (view) => {
      const frame = document.createElement('iframe');
      frame.src = 'https://github1s.com/asanaliiii/macOS';
      Object.assign(frame.style, { width: '100%', height: '100%', border: 'none' });
      view.appendChild(frame);
    });
  }

  // 7.5 Desmos Graphic Calculator Sandbox
  function openDesmos() {
    createSystemWindow('desmos', 'Desmos 3D Graphing Calculator', 800, 500, (view) => {
      const frame = document.createElement('iframe');
      frame.src = 'https://www.desmos.com/3d?lang=en';
      Object.assign(frame.style, { width: '100%', height: '100%', border: 'none' });
      view.appendChild(frame);
    });
  }

  // 7.6 Safari Web Emulator
  function openSafari() {
    createSystemWindow('safari', 'Safari Browser', 700, 450, (view) => {
      const bar = document.createElement('div');
      Object.assign(bar.style, { height: '38px', backgroundColor: '#f6f6f6', borderBottom: '1px solid #d1d1d6', display: 'flex', alignItems: 'center', padding: '0 10px' });
      const address = document.createElement('input'); address.value = 'https://github.com/asanaliiii/macOS';
      Object.assign(address.style, { flex: '1', borderRadius: '6px', border: '1px solid #c7c7cc', padding: '4px 12px', fontSize: '13px', textAlign: 'center', outline: 'none' });
      bar.appendChild(address); view.appendChild(bar);

      const panel = document.createElement('div');
      Object.assign(panel.style, { flex: '1', padding: '40px', textAlign: 'center', backgroundColor: '#ffffff', color: '#333' });
      panel.innerHTML = `<h2>Safari Security Architecture</h2><p>Browsing context: <b>${address.value}</b></p><br><p style="color:#666; font-size:12px;">Notice: Live websites enforcing strict X-Frame-Options cannot frame directly. Check out your official repository at GitHub directly using the Dock link!</p>`;
      view.appendChild(panel);
    });
  }

  // 7.7 Settings App Panel
  function openSettings() {
    createSystemWindow('settings', 'System Settings', 500, 360, (view) => {
      view.style.padding = '20px'; view.style.boxSizing = 'border-box';
      view.innerHTML = `<h2>System Specifications</h2>
                        <hr style="border:0; border-top:1px solid #e5e5ea; margin: 15px 0;">
                        <p><b>OS Name:</b> MacOS.js</p>
                        <p><b>Kernel Platform:</b> Pure JavaScript (ECMAScript Engine)</p>
                        <p><b>Developer Account:</b> @asanaliiii</p>
                        <p><b>System Build Status:</b> Stable Production Environment</p>`;
    });
  }

  // 7.8 Dynamic Frame Generator (IINA, App Store, Visual Studio Fallback)
  function openWebPage(name, url) {
    const slug = name.toLowerCase().replace(/\s+/g, '');
    createSystemWindow(slug, name, 750, 480, (view) => {
      const iframe = document.createElement('iframe');
      iframe.src = url;
      Object.assign(iframe.style, { width: '100%', height: '100%', border: 'none' });
      view.appendChild(iframe);
    });
  }

  // --- 8. Component: Dock Panel Layout ---
  const dock = document.createElement('div');
  Object.assign(dock.style, {
    position: 'fixed', bottom: '12px', left: '50%', transform: 'translateX(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.25)', backdropFilter: 'blur(35px)', webkitBackdropFilter: 'blur(35px)',
    padding: '8px 14px', borderRadius: '22px', display: 'flex', alignItems: 'end', gap: '14px',
    border: '1px solid rgba(255, 255, 255, 0.35)', boxShadow: '0 25px 50px rgba(0,0,0,0.3)', zIndex: '9995'
  });

  for (let key in apps) {
    const targetApp = apps[key];
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex'; wrapper.style.flexDirection = 'column'; wrapper.style.alignItems = 'center';

    const node = document.createElement('div');
    Object.assign(node.style, { width: '48px', height: '48px', cursor: 'pointer', transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)' });
    node.innerHTML = targetApp.icon;

    node.onmouseenter = () => node.style.transform = 'scale(1.28) translateY(-10px)';
    node.onmouseleave = () => node.style.transform = 'scale(1) translateY(0)';
    node.onclick = targetApp.action;

    const dotIndicator = document.createElement('div');
    dotIndicator.id = `indicator-${targetApp.id}`;
    Object.assign(dotIndicator.style, { width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#ffffff', marginTop: '5px', opacity: '0', transition: 'opacity 0.2s ease' });

    wrapper.appendChild(node); wrapper.appendChild(dotIndicator);
    dock.appendChild(wrapper);
  }
  document.body.appendChild(dock);

  // Initialize Core Application Workspace on Start
  openFinder();

})();