const {app,BrowserWindow}=require('electron');
function c(){const w=new BrowserWindow({width:520,height:760,title:'김부이 PC',autoHideMenuBar:true});w.loadFile('index.html')}
app.whenReady().then(c);
app.on('window-all-closed',()=>app.quit());
