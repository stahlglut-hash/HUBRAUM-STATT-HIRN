const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1280,height:800,autoHideMenuBar:true,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}});w.loadFile('index.html');w.webContents.setWindowOpenHandler(()=>({action:'deny'}));});
app.on('window-all-closed',()=>app.quit());
