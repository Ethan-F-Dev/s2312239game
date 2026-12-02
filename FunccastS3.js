    function castS3(p) {
        const joy = p.id === 1 ? p1Touch : p2Touch;
        const enemy = p.target;
        if(p.cd.s3 > 0 || p.hp <= 0) return;
        // Tai S3 Restriction
        if(p.status.stunned > 0 || p.status.disarmed > 0 || p.isCasting) if(p.charIdx != 52) return;
        p.cd.s3 = CHAR_DATA[p.charIdx].s3Cd;
    
    if(p.charIdx === 55){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "orange", 250, p, "🥩", 2.5, 500, (e) =>{
                    p.jianS3 = true
                    p.jianS3buff = 5
                    setGameTimeout(()=> {p.jianS3 = false; p.jianS3buff = 0.5} ,15000)
                    }, 15, false, false, false, false));
    }
    
    if(p.charIdx === 54){
        if(dist(p, p.target) < 300){
            if(p.target.buffs.slow < 1){
                let e = p.target
               p.applyStatus("losegrip", 2000)
               floatTexts.push(new FloatText(p.x, p.y-80, "已鎖定！", "cyan")); 
               p.nianUlt = true
               let c = 0
               let k = setGameInterval(()=> {if(c < 20){c++; shakeAmount = 10} else {clearInterval(k)}},100)
               setGameTimeout(() => {
                        p.nianBuff = 0;
                        setGameInterval(()=> {p.nianBuff += 100},120)
                        let ballAng = Math.atan2(e.y - p.y, e.x - p.x);
                        let proj = new Projectile(p.x, p.y, ballAng, 22, "cyan", 0, p, "❄️", 2.5, 1500, (hitE) => {
                            let dmg = 500 + p.nianBuff
                            enemy.trueDamage(dmg)
                            if(hitE.hp <= 1) {let tempSA = 0; if (e.status && e.status.superArmor > 0) { 
                            tempSA = e.status.superArmor; 
                            e.status.superArmor = 0; // 暫時拔除原生霸體
                        }p.isUntouchable = true; hitE.hp = 1; hitE.casting = true; hitE.takeDamage(0, 40); hitE.applyStatus("stunned", 100000);
                            setGameTimeout(()=>{ p.target.nianCube1 = true; setGameTimeout(()=>{hitE.nianCube2 = true; setGameTimeout(()=>{hitE.nianCube3 = true; setGameTimeout(()=> {setGameTimeout(()=> p.isUntouchable = false, 200); enemy.applyStatus("stunned", 1); for(let i=0; i<25; i++) particles.push(new Particle(p.target.x + 40, p.target.y, "cyan", "normal", "", 2.0)); hitE.takeDamage(99999); p.target.nianCube1 = false; p.target.nianCube2 = false; shakeAmount = 70; p.target.nianCube3 = false},1200)},300)
                                
                            },300)
                                
                            },300)
                                
                            }
                            else { }
                            shakeAmount = 25;
                        }, 40);
                        proj.trackingTarget = e;
                        let trackInt = setGameInterval(() => {
                            if (proj.life <= 0 || !proj.trackingTarget) { clearInterval(trackInt); return; }
                            let ta = Math.atan2(proj.trackingTarget.y - proj.y, proj.trackingTarget.x - proj.x);
                            let aDiff = ta - proj.angle;
                            if (aDiff > Math.PI) aDiff -= 2 * Math.PI; if (aDiff < -Math.PI) aDiff += 2 * Math.PI;
                            proj.angle += aDiff * 0.15;
                            proj.vx = Math.cos(proj.angle) * proj.speed; proj.vy = Math.sin(proj.angle) * proj.speed;
                        }, 16);
                        projectiles.push(proj);
                        p.nianUlt = false
                    }, 2000);
            } else {
                p.cd.s3 = 0
            }
        } else {
            p.cd.s3 = 0
            
        }
    }
    if(p.charIdx === 53){
        if(p.mbState == 1){
            p.color = "#F5D356"
            p.addShield(300)
            p.mbState = 2
            p.mbEnh += 2
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
            aimAngle = Math.atan2(joy.joyY, joy.joyX); 
            p.angle = aimAngle; 
            let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250;
            let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16); 
            setGameTimeout(() => {clearInterval(sInt)}, 150);
            setGameTimeout(()=>{
            for(let i=0; i<20; i++) {
                    let ang = p.angle - Math.PI/4 + (Math.PI/2 * (i/20));
                    projectiles.push(new Projectile(p.x, p.y, ang, 25, "orange", 15 * p.buffs.atk, p, "", 0.5, 200, (e) =>{
                    if (p.mbPineapple != true){
                          p.heal(33*p.buffs.atk)
                          p.mbMango += 1
                         }    
                    }, 15, false, false, false, false));
                }
            }, 500)
        } else {
            p.mbState = 1
            p.color = "#EB7344"
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
            aimAngle = Math.atan2(joy.joyY, joy.joyX); 
            p.angle = aimAngle; 
            let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250;
            let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.15; p.y += (ty - p.y)*0.15; }, 16); 
            setGameTimeout(() => {clearInterval(sInt)}, 150);
            setGameTimeout(()=> {
            p.mbSuper = true
            let c = 0
            p.applyStatus("losegrip", 3000)
            let tt = setGameInterval(()=>{
                if(c <= 60){
                    let rN = Math.floor(Math.random() * 360) + 1;
                    projectiles.push(new Projectile(p.x, p.y, rN, 25, "orange", 0 * p.buffs.atk, p, "", 0.5, 150, (e) =>{}, 15, false, false, false, false));
                    c++
                    p.buffs.slow = 0.2
                    if(dist(p, p.target) < 150){
                      enemy.takeDamage(20 * p.buffs.atk)
                      if (!p.mbPineapple){
                          p.mbMango += 1
                      } else {
                          enemy.trueDamage(4 * p.buffs.atk)
                      }
                    }
                } else{
                    p.mbSuper = false
                    clearInterval(tt)
                }
            },50)
            },500)
        }
    }
    
    if(p.charIdx === 52){
        setGameTimeout(()=>{ p.activeWarning = null; if(dist(p, p.target) < 280) {
            p.axeFly = true
            p.axePassive()
            p.isCasting = true
            let c = 0;
            let rd = setGameInterval(()=> {
                if(c < 10){
                shakeAmount = 1
                let tx = (enemy.x - p.x)/ (11-c);
                let ty = (enemy.y - p.y)/ (11 - c);
                p.x += tx; p.y += ty;
                c++
                }else{
                    particles.push(new Particle(enemy.x, enemy.y, "red", "normal", "跳砍！", 3.0)); 
                    p.axeS3 = true 
                    p.axeFly = false
                    p.isCasting = false
                    p.heal(200)
                    enemy.trueDamage(550 + p.axeRage * 66); 
                    setGameTimeout(()=> p.axeS3 = false, 5000)
                    for(let j=0; j<25; j++) particles.push(new Particle(enemy.x, enemy.y, "orange", "normal", "🩸", 3.0)); clearInterval(rd);shakeAmount = 150;}},10)
            }else{
                p.cd.s3 = 0;
                particles.push(new Particle(enemy.x, enemy.y, "red", "normal", "距離過遠！", 3.0)); 
            } }, 100); 
    }

    if(p.charIdx === 51){
       setGameTimeout(()=>{
        p.makX = p.x
        p.makY = p.y
        p.makRa = 50;
        p.makS3State = true;
        p.cd.s1 *= 0.4
        p.heal((p.maxHp - p.hp)*0.35)
        p.makShowcase = true
        p.speed = 3.8;
        p.buffs.atk = 1.3;
        if(dist(p.target, {x:p.makX, y:p.makY}) < 500){
        enemy.isCasting = true;
        enemy.cd.s1 += 5000;
        enemy.cd.s2 += 5000;
        enemy.cd.s3 += 5000;
        } else {
            setGameTimeout(()=> p.makShowcase = false, 1200)
        }
        let k = 1
        let mr = setGameInterval(()=>{if(k <= 10){k++; p.makRa += 50;}else{clearInterval(mr)}},30)
        setGameTimeout(()=>{p.makS3State = false;
                            p.makShowcase = false;
                            enemy.isCasting = false;
                            p.buffs.atk = 1.0;}, 5000)
       },1000)
    }

    if(p.charIdx === 50){
     if(p.moonPower >= 60){
         p.moonPower -= 50;
     floatTexts.push(new FloatText(p.x, p.y - 80, "月華之力！", "yellow"));
     p.applyStatus("SuperArmor")
     setGameTimeout(()=>{
      let c = 1;
      let mb = setGameInterval(()=> {if(c<6){c++; const tx = p.target.x, ty = p.target.y; p.activeWarning = { type:'circle', r:125, x: tx, y: ty, color: 'rgba(255,255,0,0.6)' }; setGameTimeout(() => { if(dist({x: tx, y: ty}, p.target) < 150) { p.target.takeDamage(200, 2); enemy.applyStatus("stunned", 100); shakeAmount = 20; floatTexts.push(new FloatText(p.x, p.y-80, "滿月轟炸！", "gold")); } p.activeWarning = null; }, 250); }else{clearInterval(mb)}},500)
     },800)
     } else {
       floatTexts.push(new FloatText(p.x, p.y - 80, "戰意值不足！", "yellow"));
     }
    }

    if(p.charIdx === 49){
        shakeAmount = 50;
        p.activeWarning = { type:'circle', r: 120, x: p.x, y: p.y, color: 'red' }; 
        setGameTimeout(()=>{ p.activeWarning = null; if(dist(p, p.target) < 130) {
            p.riseBuff = true; setGameTimeout(()=> p.riseBuff = false, 800)
            if(p.riseTrans == true){p.heal(135 + ((p.maxHp - p.hp)*0.1));enemy.takeDamage(1000); enemy.applyStatus("stunned", 1200); p.isTransparent = false; p.riseTrans = false;} else {enemy.takeDamage(700)}
            let c = 0;
            let rd = setGameInterval(()=> {
                if(c < 10){
                particles.push(new Particle(p.x, p.y, "red", "normal", "👆", 1.5));
                let tx = (enemy.x - p.x)/ (11 - c);
                let ty = (enemy.y - p.y)/ (11 - c);
                p.x += tx; p.y += ty;
                c++
                }else{clearInterval(rd);}},10)
            } }, 100); 
    }

    if(p.charIdx === 48){
       let startX = p.x, startY = p.y; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "⛽️")); };
       floatTexts.push(new FloatText(p.x, p.y - 80, "後備能源啓動！", "orange"));
       p.yinFuel = 70;
       p.heal(500);
       p.buffs.atk *= 1.45;
       p.yinLength = 150;
       p.yinCost = 2;
       setGameTimeout(()=> {
       p.buffs.atk = 1.0
       p.yinLength = 2
       p.yinCost = 1
       }, 10000)
    }

    if(p.charIdx === 47){
       if(p.musicNotes >= 1){
        p.heal(800);
        p.musicShield = p.musicNotes * 15;
        p.musicNotes = 0;
        p.musicStatus = false;
        p.kikiUlt = true;
        let ka = setGameInterval(()=> {
            if(p.kikiUlt == true){
                p.applyStatus("disarmed", 9999);
                if(p.kikiUltCount >= 4){
                    p.kikiUltCount = 0;
                    let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
                    aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.05; p.y += (ty - p.y)*0.05; }, 16); setGameTimeout(() => {clearInterval(sInt)}, 150);
                }

                if(dist(p, enemy) < 100){
                    projectiles.push(new Projectile(p.x, p.y, p.angle, 18, "gray", 50, p, "🎼", 0.99, 600, (e) => {p.kikiUltCount += 1}, 25, false, false, false, true));
                    } else {
                    projectiles.push(new Projectile(p.x, p.y, p.angle, 18, "gray", 25, p, "🎼", 0.99, 600, (e) => {p.kikiUltCount += 1}, 25, false, false, false, true));   
                    }
                }else{clearInterval(ka)}
            }, 250)
       } else {
        p.cd.s3 = 0;
        floatTexts.push(new FloatText(p.x, p.y - 80, "弦韵值過低！", "red"));
       }
    }

    if(p.charIdx === 46){
       if(p.hp <= 2999){
        p.cd.s1 = 0;
        p.cd.s2 = 0;
        p.addShield(200);
        p.hp = p.maxHp - p.hp;
        p.kaState = 3;
        floatTexts.push(new FloatText(p.x, p.y - 80, "血量置換！獲得強普！", "red"));
       } else {
        p.cd.s3 = 0;
        floatTexts.push(new FloatText(p.x, p.y - 80, "滿血無法使用！", "red"));
       }
    }

    if(p.charIdx === 45){
        const joy = p.id===1?p1Touch:p2Touch; 
        if(Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1){
            p.cd.s3 = 0;
            floatTexts.push(new FloatText(p.x, p.y - 80, "無法使用！", "gray"));
        } else {
        if(dist(p, enemy) < 65){p.jCanCombo = false; p.target.takeDamage(225); if(enemy.status.high >= 1){ p.cd.s3 = 100}; p.heal(60);}
        let startX = p.x, startY = p.y; 
        let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*400, ty = p.y + Math.sin(aimAngle)*400; 
        let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2;for(let i=0; i<3; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "⬜️")); };if(dist(p, enemy) < 65 && p.jcanCombo == true){p.jcanCombo = false;p.target.takeDamage(225); if(enemy.status.high >= 1){p.cd.s3 = 100; enemy.applyStatus("high", 0);}}}, 16); setGameTimeout(() => {clearInterval(sInt); if(p.jcanCombo == false){p.jcanCombo = true;}else{p.jcanCombo = true;}}, 150); 
       }
       
    }
    if (p.charIdx === 44){
    if(p.yProtection >= 50 && p.yCombo >= 2){
      p.ySuper = true;
      p.applyStatus("superArmor", 8000)
      floatTexts.push(new FloatText(p.x, p.y - 80, "浪潮之軀！", "blue", 100));
      setGameTimeout(()=> {p.ySuper = false;}, 8000)
      p.heal(50)
      p.yProtection -= 40;}
      else {
        p.cd.s3 = 1000;
        floatTexts.push(new FloatText(p.x, p.y - 80, "庇護值或波濤值不足！", "blue", 100));
      }
    }

	if (p.charIdx === 43) {
            p.cd.s3 = 38000;
            p.dxEnhancedAtk += 2; 
            
            if (p.dxState === 0) {
                // 單刀大絕
                p.isCasting = true; p.isUntouchable = true;
                floatTexts.push(new FloatText(p.target.x, p.target.y - 80, "❗️", "red", 40));
                
                let tx = p.target.x, ty = p.target.y;
                let steps = 0, maxSteps = 15; 
                let dx = (tx - p.x) / maxSteps;
                let dy = (ty - p.y) / maxSteps;
                
                let flyInt = setGameInterval(() => {
                    steps++; p.x += dx; p.y += dy;
                    particles.push(new Particle(p.x, p.y, "red", "normal", "💨", 1.5));
                    
                    if (steps >= maxSteps) {
                        clearInterval(flyInt); 
                        p.isCasting = false; p.isUntouchable = false;
                        
                        p.target.takeDamage(250 * p.buffs.atk, 43);
                        p.target.applyStatus('disarmed', 2000);
                        p.cd.s1 = 0; p.cd.s2 = 0; 
                        p.heal(200);
                        p.dxS3SingleTimer = 5000; 
                        
                        shakeAmount = 30;
                        floatTexts.push(new FloatText(p.x, p.y - 80, "天人合一！", "red"));
                    }
                }, 16);
            } else {
                // 雙刀大絕
                let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                p.x = p.target.x + Math.cos(aimAngle) * 100; 
                p.y = p.target.y + Math.sin(aimAngle) * 100;
                
                p.target.takeDamage(250 * p.buffs.atk, 43);
                p.target.applyStatus('stunned', 3000); 
                
                p.heal(200); 
                p.cd.s1 = 0; p.cd.s2 = 0;
                p.dxS3DualTimer = 5000; 
                
                shakeAmount = 30;
                for(let i=0; i<30; i++) particles.push(new Particle(p.target.x, p.target.y, "red", "normal", "⚔️", 2.0));
                floatTexts.push(new FloatText(p.x, p.y - 80, "真·天人合一！", "red"));
            }
            return;
        }
	if (p.charIdx === 42) {
            p.cd.s3 = 25000;
            p.slS3Timer = 10000; // 強化狀態 10 秒
            p.cd.s2 = Math.min(p.cd.s2, 1000); // 立刻將二技能冷卻縮短至一秒
            
            floatTexts.push(new FloatText(p.x, p.y - 80, "百變風格！", "lime"));
            shakeAmount = 30;
            for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "lime", "normal", "✨", 2.0));
            return;
        }
	if (p.charIdx === 41) {
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            
            if (!p.nhIsRanged) {
                // 近戰：移動一大段距離，沿途真傷 400
                p.isCasting = true;
                p.isUntouchable = true; // 衝刺期間無敵
                let dashSpeed = 25;
                let dashes = 0;
                let hitTarget = false;
                
                let mapRight = typeof width !== 'undefined' ? width : 2000;
                let mapBottom = typeof height !== 'undefined' ? height : 2000;
                
                let dashInt = setGameInterval(() => {
                    p.x += Math.cos(aimAngle) * dashSpeed;
                    p.y += Math.sin(aimAngle) * dashSpeed;
                    p.x = Math.max(0, Math.min(mapRight, p.x));
                    p.y = Math.max(0, Math.min(mapBottom, p.y));
                    
                    particles.push(new Particle(p.x, p.y, "black", "normal", "💨", 1.5));
                    
                    if (!hitTarget && Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 60 + p.target.radius) {
                        hitTarget = true;
                        let dmg = 300; // 真實傷害
                        p.target.trueDamage(dmg)
                        if (p.target.hp <= 0) { p.target.hp = 1; p.target.takeDamage(9999, 41); }
                        if (p.nhNightfallActive) p.heal(dmg * 0.6);
                        
                        p.target.applyStatus('stunned', 1000);
                        shakeAmount = 30;
                        for(let i=0; i<20; i++) particles.push(new Particle(p.target.x, p.target.y, "red", "normal", "🩸", 2.0));
                    }
                    
                    dashes++;
                    if (dashes >= 20) { 
                        clearInterval(dashInt); 
                        p.isCasting = false; p.isUntouchable = false;
                        p.cd.s1 = 0; p.cd.s2 = 0; // 刷新一二技能
                        p.cd.s3 = 32000
                        p.heal(200);              // 恢復 200 血
                        p.nhS3AtkSpdTimer = 5000; // 攻速上升 30% 持續 5 秒
                    }
                }, 16);
                
            } else {
                // 遠程：扇形瞬間每0.5秒爆出20個🔪 (持續3秒 = 6波)，結束爆出巨大 💣
                // 引導施法
                let waveCount = 0;
                
                let waveInt = setGameInterval(() => {
                    waveCount++;
                    // 爆出20個🔪 (10點真傷)
                    for(let i=0; i<20; i++) {
                        let offsetAng = (Math.random() - 0.5) * Math.PI / 2; // 扇形擴散
                        let projAngle = aimAngle + offsetAng;
                        projectiles.push(new Projectile(p.x, p.y, projAngle, 18 + Math.random()*5, "gray", 0, p, "🔪", 1.2, 800, (e) => {
                            let dmg = 5; // 真傷
                            p.target.trueDamage(dmg)
                            if (e.hp <= 0) { e.hp = 1; e.takeDamage(9999, 41); }
                            else floatTexts.push(new FloatText(e.x, e.y - 40, "-10", "white"));
                            if (p.nhNightfallActive) p.heal(dmg * 0.6);
                        }, 20));
                    }
                    
                    if (waveCount >= 6) { // 3秒內每0.5秒發動
                        clearInterval(waveInt);
                        // 結束時的巨大 💣
                        projectiles.push(new Projectile(p.x, p.y, aimAngle, 20, "black", 0, p, "💣", 5.0, 1000, (e) => {
                            let dmg = 300 * p.buffs.atk;
                            e.takeDamage(dmg, 41);
                            if (p.nhNightfallActive) p.heal(dmg * 0.6);
                            e.applyStatus('stunned', 2000);
                            shakeAmount = 40;
                            for(let j=0; j<30; j++) particles.push(new Particle(e.x, e.y, "orange", "normal", "💥", 3.0));
                        }, 80));
                        
                        p.isCasting = false;
                        p.cd.s1 = 0; p.cd.s2 = 0; // 刷新一二技能
                        
                        floatTexts.push(new FloatText(p.x, p.y - 80, "絕殺陣", "purple"));
                    }
                }, 300);
            }
            return;
        }
	if (p.charIdx === 40) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            p.isCasting = true;
            p.cd.s3 = 35000;
            
            let wave = new Projectile(p.x, p.y, aimAngle, 25, "cyan", 0, p, "〰️", 2.0, 1000, (e) => {
                p.isCasting = false;
                e.takeDamage(100 * p.buffs.atk, 40); // 瞬間 300 傷害
                
                // 瞬間互換位置
                let tx = e.x, ty = e.y;
                e.x = p.x; e.y = p.y;
                p.x = tx; p.y = ty;
                shakeAmount = 30;
                floatTexts.push(new FloatText(p.x, p.y - 100, "博弈開始", "cyan"));
                for(let i=0; i<20; i++) particles.push(new Particle(p.x, p.y, "cyan", "normal", "🌀", 2.0));
                
                // 博弈判定 (這裡的攻擊全為 True Damage，完美實作「無視免傷穿透效果」)
                if (e.hp < p.hp) {
                    // 敵人血量較低：發射 3 顆追蹤真傷能量彈 (每顆 250)
                    let shots = 0;
                    let sInt = setGameInterval(() => {
                        shots++;
                        let ballAng = Math.atan2(e.y - p.y, e.x - p.x) + (Math.random() - 0.5);
                        let proj = new Projectile(p.x, p.y, ballAng, 12, "cyan", 0, p, "🔹", 1.5, 1500, (hitE) => {
                            e.trueDamage(180)
                            if(hitE.hp <= 0) { hitE.hp = 1; hitE.takeDamage(9999, 40); }
                            else { }
                            shakeAmount = 10;
                        }, 25);
                        proj.trackingTarget = e;
                        let trackInt = setGameInterval(() => {
                            if (proj.life <= 0 || !proj.trackingTarget) { clearInterval(trackInt); return; }
                            let ta = Math.atan2(proj.trackingTarget.y - proj.y, proj.trackingTarget.x - proj.x);
                            let aDiff = ta - proj.angle;
                            if (aDiff > Math.PI) aDiff -= 2 * Math.PI; if (aDiff < -Math.PI) aDiff += 2 * Math.PI;
                            proj.angle += aDiff * 0.15; // 追蹤轉向
                            proj.vx = Math.cos(proj.angle) * proj.speed; proj.vy = Math.sin(proj.angle) * proj.speed;
                        }, 16);
                        projectiles.push(proj);
                        if (shots >= 3) clearInterval(sInt);
                    }, 300);
                } else {
                    // 敵人血量較高：自身恢復至敵人當前血量，並發射 1 顆大能量彈 (500真傷 + 暈眩)
                    let healAmt = e.hp - p.hp;
                    if (healAmt > 0) p.heal(healAmt);
                    
                    setGameTimeout(() => {
                        let ballAng = Math.atan2(e.y - p.y, e.x - p.x);
                        let proj = new Projectile(p.x, p.y, ballAng, 10, "cyan", 0, p, "💠", 2.5, 1500, (hitE) => {
                            hitE.trueDamage(500)
                            if(hitE.hp <= 0) { hitE.hp = 1; hitE.takeDamage(9999, 40); }
                            else {}
                            hitE.applyStatus('stunned', 2000);
                            shakeAmount = 25;
                        }, 40);
                        proj.trackingTarget = e;
                        let trackInt = setGameInterval(() => {
                            if (proj.life <= 0 || !proj.trackingTarget) { clearInterval(trackInt); return; }
                            let ta = Math.atan2(proj.trackingTarget.y - proj.y, proj.trackingTarget.x - proj.x);
                            let aDiff = ta - proj.angle;
                            if (aDiff > Math.PI) aDiff -= 2 * Math.PI; if (aDiff < -Math.PI) aDiff += 2 * Math.PI;
                            proj.angle += aDiff * 0.15;
                            proj.vx = Math.cos(proj.angle) * proj.speed; proj.vy = Math.sin(proj.angle) * proj.speed;
                        }, 16);
                        projectiles.push(proj);
                    }, 500);
                }
            }, 30, false, true, false, false);
            
            projectiles.push(wave);
            setGameTimeout(() => { p.isCasting = false; }, 1000); // 防呆解鎖
            return;
        }
	if (p.charIdx === 39) {
            p.cd.s1 = 0; p.cd.s2 = 0; p.ynUltTimer = 6000;
            floatTexts.push(new FloatText(p.x, p.y - 80, "毫無保留！", "orange"));
            
            if (p.target.hp < 600) {
                p.target.isYnS3Execute = true; // 開啟斬殺許可
                p.target.takeDamage(9999, 39);
                particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "━", 5.0, 1, 60)); 
                floatTexts.push(new FloatText(p.target.x, p.target.y - 80, "終結", "red"));
            } else {
                p.target.ynFrightenTimer = 6000;
                floatTexts.push(new FloatText(p.target.x, p.target.y - 80, "驚嚇", "purple"));
            }
            
            shakeAmount = 40;
            for(let i=0; i<40; i++) particles.push(new Particle(p.x, p.y, "orange", "normal", "💥", 2.5));
            return;
        }
	if (p.charIdx === 38) {
            p.docS3Active = true;
            p.docS3Timer = 3000; // 持續3秒
            p.docS3Tick = 0;     // 重置傷害計時器
            p.docS3EmojiSpawnTimer = 0; // 重置 Emoji 發射計時器
            p.docS3Spawned = 0;         // 重置已發射 Emoji 數量
            
            let stanceName = p.docStance === 0 ? "傷害點穴" : "恢復點穴";
            let color = p.docStance === 0 ? "#1E3A8A" : "#2E8B57";
            floatTexts.push(new FloatText(p.x, p.y - 80, stanceName, color));
            return;
        }
	if (p.charIdx === 37) {
            // 瞬間降落在敵人頭上
            p.isCasting = true; p.isUntouchable = true;
            p.x = p.target.x; p.y = p.target.y;
            
            // 造成 300 點瞬間傷害
            let dmg = 300 * p.buffs.atk;
            if (p.tlS2Timer > 0 && !p.target.isUntouchable) { // 真傷
                p.target.trueDamage(dmg)
                if(p.target.hp <= 0) { p.target.hp = 1; p.target.takeDamage(9999, 37); }
            } else if (p.tlS2Timer <= 0) {
                p.target.takeDamage(dmg, 37);
            }
            shakeAmount = 25;
            
            // 進入高速旋轉型態
            p.tlS3Active = true;
            if (!p.tlS3SpeedBuffApplied) {
                p.buffs.speed += 0.3; // 速度增加 30%
                p.tlS3SpeedBuffApplied = true;
            }
            
            floatTexts.push(new FloatText(p.x, p.y - 80, "高速旋轉!", "gray"));
            for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "gray", "normal", "🌪️", 2.5));
            
            setGameTimeout(() => { p.isCasting = false; p.isUntouchable = false; }, 100);
            return;
        }
	if (p.charIdx === 36) {
            if (!p.lpCrutchOut || !p.lpCrutchPos) {
                floatTexts.push(new FloatText(p.x, p.y - 80, "拐杖不在場上!", "red"));
                p.cd.s3 = 0; return;
            }
            
            p.x = p.lpCrutchPos.x;
            p.y = p.lpCrutchPos.y;
            p.triggerLpRetrieve(); 
            
            p.activeWarning = { type: 'circle', r: 100, color: 'rgba(255, 0, 0, 0.5)', x: p.x, y: p.y };
            setGameTimeout(() => {
                p.activeWarning = null;
                if (dist(p, p.target) <= 100 + p.target.radius) {
                    p.target.takeDamage(110 * p.buffs.atk, 36);
                    let pushAng = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                    p.target.x += Math.cos(pushAng) * 100;
                    p.target.y += Math.sin(pushAng) * 100;
                }
            }, 50);
            
            p.lpS3BuffTimer = 10000;
            floatTexts.push(new FloatText(p.x, p.y - 80, "驚人靈敏度!", "orange"));
            for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "lime", "normal", "💨", 2.0));
            
            shakeAmount = 25;
            return;
        }
	if (p.charIdx === 35) {
            p.clovisFlying = true;
            p.clovisFlyTimer = 0;
            floatTexts.push(new FloatText(p.x, p.y - 80, "飛行模式啟動", "lime"));
            shakeAmount = 20;
            return;
        }
	if (p.charIdx === 34) {
            if (p.qxMarks.length === 0) {
                floatTexts.push(new FloatText(p.x, p.y - 80, "場上無標記!", "gray"));
                p.cd.s3 = 0; return;
            }

            p.isCasting = true; p.isUntouchable = true;
            let s3Hit = false;
            
            if (p.qxEnergy >= 100) {
                p.qxUltLifesteal = true;
                floatTexts.push(new FloatText(p.x, p.y - 100, "終極吸血啟動!", "lime"));
            } else {
                p.qxUltLifesteal = false;
            }
            
            let path = [];
            let currentPos = { x: p.x, y: p.y };
            let remainingMarks = [...p.qxMarks];
            
            while(remainingMarks.length > 0) {
                remainingMarks.sort((a, b) => dist(currentPos, a) - dist(currentPos, b));
                let nextMark = remainingMarks.shift();
                path.push(nextMark);
                currentPos = { x: nextMark.x, y: nextMark.y };
            }

            let currentIdx = 0;
            let jumpInt = setGameInterval(() => {
                if (currentIdx >= path.length) {
                    clearInterval(jumpInt);
                    p.isCasting = false; p.isUntouchable = false;
                    p.qxUltTimer = 15000; // 進入15秒強化狀態
                    floatTexts.push(new FloatText(p.x, p.y - 80, "完全之體！", "lime"));
                    
                    // 💡 未命中給予 20 點能量
                    if (!s3Hit) { p.qxEnergy = Math.min(100, p.qxEnergy + 20); floatTexts.push(new FloatText(p.x, p.y - 100, "+20 能量", "lime")); }
                    return;
                }
                
                let targetMark = path[currentIdx];
                let distToMark = Math.hypot(targetMark.x - p.x, targetMark.y - p.y);
                let dashSpeed = 35 * timeScale; 

                if (distToMark > dashSpeed) {
                    let ang = Math.atan2(targetMark.y - p.y, targetMark.x - p.x);
                    p.x += Math.cos(ang) * dashSpeed;
                    p.y += Math.sin(ang) * dashSpeed;
                    particles.push(new Particle(p.x, p.y, "rgba(46, 204, 113, 0.5)", "normal", "", 1.0)); 
                } else {
                    p.x = targetMark.x; p.y = targetMark.y;
                    
                    p.activeWarning = { type: 'circle', r: 150, color: 'rgba(255, 0, 0, 0.5)', x: p.x, y: p.y };
                    setGameTimeout(() => p.activeWarning = null, 100);
                    
                    if (dist(p, p.target) <= 150 + p.target.radius) {
                        s3Hit = true;
                        let act = p.target.takeDamage(150 * p.buffs.atk, 34);
                        if (p.qxUltLifesteal) p.heal((act.hpDmg + act.shieldDmg) * 0.5);
                        
                        p.cd.s3 = Math.max(0, p.cd.s3 - 5000); 
                        p.addShield(200); 
                        
                        let pushAng = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                        p.target.x += Math.cos(pushAng) * 40; 
                        p.target.y += Math.sin(pushAng) * 40;
                    }
                    
                    for(let i=0; i<15; i++) particles.push(new Particle(p.x, p.y, "lime", "normal", "💥", 1.5));
                    shakeAmount = 15;
                    currentIdx++; 
                }
            }, 16); 
            return;
        }

	if (p.charIdx === 33 || p.mimOriginalCharIdx === 33) {
            // 如果是在傀儡狀態下按下大招（二段） => 手動解除
            if (p.mimIsPuppet) {
                p.endMimicPuppet();
                return;
            }
            
            // 一段大招邏輯
            if (p.mimPieces < 5) {
                // 未集齊：消耗並強化
                if (p.mimPieces > 0) {
                    let healAmt = p.mimPieces * 200;
                    let buffAmt = p.mimPieces * 0.05;
                    p.heal(healAmt);
                    
                    p.buffs.speed += buffAmt;
                    p.buffs.atk += buffAmt;
                    
                    floatTexts.push(new FloatText(p.x, p.y - 80, `強化啟動!`, "yellow"));
                    
                    // 5秒後收回 Buff
                    setGameTimeout(() => {
                        p.buffs.speed -= buffAmt;
                        p.buffs.atk -= buffAmt;
                    }, 5000);
                    
                    p.mimPieces = 0;
                } else {
                    floatTexts.push(new FloatText(p.x, p.y - 80, "無碎片", "gray"));
                    p.cd.s3 = 0; // 不扣CD
                }
            } else {
                // 集齊5個：化身敵方角色！
                p.mimPieces = 0;
                p.mimMirror = { x: p.x, y: p.y };
                p.mimOriginalCharIdx = 33;
                p.charIdx = p.target.charIdx; // 核心：將自己的判斷ID換成對手
                
                // 設定數值與外觀
                p.hp = CHAR_DATA[33].hp * 0.5; // 最大血量的一半
                p.maxHp = CHAR_DATA[33].hp;
                p.color = CHAR_DATA[p.charIdx].color;
                p.speed = CHAR_DATA[p.charIdx].speed;
                
                
                // 刷新所有技能
                p.cd = { s1: 0, s2: 0, s3: 0, atk: 0, recover: p.cd.recover };
                
                p.mimIsPuppet = true;
                p.mimPuppetTimer = 6000; // 6秒自動解除
                p.mimPuppetDmgDealt = 0;
                
                floatTexts.push(new FloatText(p.x, p.y - 100, `化身為 ${CHAR_DATA[p.charIdx].name}!`, "magenta"));
                shakeAmount = 30;
                for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "magenta", "normal", "🪞", 2.0));
            }
            return;
        }

	if (p.charIdx === 32) {
	    playSkillSound(32, "s3")
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX);
            
            p.heal(300);
            p.cd.s1 = 0; // 刷新一二技能冷卻
            p.cd.s2 = 0;
            floatTexts.push(new FloatText(p.x, p.y - 80, "驚濤駭浪！", "blue"));
            
            // 建立長方形推進區域 (前3秒 phase1，後5秒 phase2)
            p.shS3Zone = {
                x: p.x, y: p.y, angle: aimAngle,
                length: 600, width: 300,
                timer: 3000, phase: 1, tickTimer: 0
            };
            // 瞬間向前爆出 350 個 🌊 emoji，利用延遲製造層層漸進效果
            for (let i = 0; i < 350; i++) {
                let distForward = Math.random() * 600;
                let distSide = (Math.random() - 0.5) * 300;
                let px = p.x + Math.cos(aimAngle) * distForward - Math.sin(aimAngle) * distSide;
                let py = p.y + Math.sin(aimAngle) * distForward + Math.cos(aimAngle) * distSide;
                setGameTimeout(() => {
                    particles.push(new Particle(px, py, "blue", "normal", "🌊", 1.5));
                }, distForward); // 距離越遠越慢爆出
            }
            shakeAmount = 40;
            return;
        }

	if (p.charIdx === 31) {
            let rangeMult = p.yhUltTimer > 0 ? 1.3 : 1.0;

            // 1. 瞬間爆發 300 點傷害並暈眩 2 秒
            if (Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 200 * rangeMult + p.target.radius) {
                p.target.takeDamage(300, 31);
                p.target.applyStatus('stunned', 2000);
            }
            shakeAmount = 30;

            // 2. 自身消失飛天 (無法選中、隱身)
            p.yhUltFlying = true; 
            p.isUntouchable = true; 
            p.isVisible = false; // 🔴 隱身設定：讓本體從畫面上完全消失不見
            floatTexts.push(new FloatText(p.x, p.y - 80, "雲龍飛天", "gray"));

            // 3. 身後留下層層遞進的灰色漣漪特效
            let rippleInt = setGameInterval(() => {
                if (!p.yhUltFlying) { clearInterval(rippleInt); return; }
                particles.push(new Particle(p.x, p.y, "rgba(128,128,128,0.5)", "normal", "○", 2.0, 0.4, 0));
            }, 150);

            // 4. 3秒後落地
            setGameTimeout(() => {
                clearInterval(rippleInt);
                p.yhUltFlying = false;
                p.isUntouchable = false;
                p.isVisible = true; // 🔴 落地恢復可見

                // 落地造成 250 傷害並額外繳械 3 秒
                if (Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 200 * rangeMult + p.target.radius) {
                    p.target.takeDamage(250, 31);
                    p.target.applyStatus('disarmed', 3000);
                }
                shakeAmount = 40;

                // 周圍爆出 100 個 💨 emoji
                for (let i = 0; i < 100; i++) {
                    particles.push(new Particle(p.x, p.y, "white", "normal", "💨", 1.2, 1, 10));
                }

                // 自身進入強化狀態 (持續 8 秒)
                p.yhUltTimer = 8000;
                p.yhUltEnAtkCount = 5; // 立刻獲得 5 次強化普攻
                floatTexts.push(new FloatText(p.x, p.y - 80, "雲龍強化！", "yellow"));
            }, 3000); // 飛天 3 秒
            
            return;
        }

	if (p.charIdx === 30) {
            // 自身狀態與刷新
            p.chainUltTimer = 5000; // 增益持續 5 秒
            p.cd.s1 = 0; p.cd.s2 = 0; 
            p.chainS1Phase = 1; p.chainLinkTarget = null; p.chainLinkPos = null;
            
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : Math.atan2(p.target.y - p.y, p.target.x - p.x);
            
            // 發射瞬間的特效
            for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "white", "normal", "🔗", 1.0, 1, 10, aimAngle + (Math.random()-0.5)));

            // 手動模擬投射物飛行 (避免缺少 Projectile 類別導致崩潰)
            let projX = p.x;
            let projY = p.y;
            let speed = 15; // 飛行速度
            let maxDist = 500; // 最大射程
            let traveled = 0;
            let hit = false;
            
            let pInt = setGameInterval(() => {
                if (hit || traveled >= maxDist) {
                    clearInterval(pInt);
                    return;
                }
                
                projX += Math.cos(aimAngle) * speed;
                projY += Math.sin(aimAngle) * speed;
                traveled += speed;
                
                // 繪製飛行中的巨大牢籠特效
                for(let i=0; i<5; i++) {
                    particles.push(new Particle(projX + (Math.random()-0.5)*50, projY + (Math.random()-0.5)*50, "white", "normal", "🔗", 1.5));
                }
                
                // 碰撞判定
                if (Math.hypot(p.target.x - projX, p.target.y - projY) <= 50 + p.target.radius) {
                    hit = true;
                    p.target.takeDamage(250, 30);
                    p.target.applyStatus('stunned', 5000); // 綁定 5 秒
                    
                    // 命中時的大爆發特效
                    for(let i=0; i<80; i++) {
                        particles.push(new Particle(p.target.x + (Math.random()-0.5)*80, p.target.y + (Math.random()-0.5)*80, "white", "normal", "🔗", 1.5, 1, 5));
                    }
                    clearInterval(pInt);
                }
            }, 16);
            
            return;
        }


        
	if (p.charIdx === 29) {
            p.isCasting = true; p.applyStatus('superArmor', 1000);
            let hasNest = p.yfNest && Math.hypot(p.yfNest.x - p.x, p.yfNest.y - p.y) <= 450;
            let targetX = hasNest ? p.yfNest.x : p.x + Math.cos(p.angle) * 450;
            let targetY = hasNest ? p.yfNest.y : p.y + Math.sin(p.angle) * 450;
            let maxSteps = hasNest ? 10 : 15;
            let stepX = (targetX - p.x) / maxSteps, stepY = (targetY - p.y) / maxSteps;
            let steps = 0, dragTarget = null;
            
            let sInt = setGameInterval(() => {
                p.x += stepX; p.y += stepY; steps++;
                if (hasNest) particles.push(new Particle(p.x + (Math.random()-0.5)*60, p.y + (Math.random()-0.5)*60, "gray", "normal", "🌪️", 1.0));
                if (!dragTarget && Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 50 + p.target.radius) { dragTarget = p.target; p.target.takeDamage(300, 29); }
                if (dragTarget) { dragTarget.x = p.x; dragTarget.y = p.y; dragTarget.applyStatus('stunned', 100); }
                if (steps >= maxSteps) {
                    clearInterval(sInt); p.isCasting = false; p.cd.s1 = 0; p.cd.s2 = 0; p.yfS2Resets = 0;
                    if (hasNest) { shakeAmount = 30; p.heal(200); if (Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 200 + p.target.radius) p.target.takeDamage(200, 29); for(let i=0; i<20; i++) particles.push(new Particle(p.x, p.y, "white", "normal", "💨", 2.0)); }
                    p.yfNest = null;
                }
            }, 16);
            return;
        }

        if (p.charIdx === 28) {
            if (p.wenAiming) {
                p.activeWarning = { type: 'circle', r: 200, color: 'rgba(255,255,255,0.7)', x: p.x, y: p.y };
                setGameTimeout(() => {
                    p.activeWarning = null;
                    if (dist(p, enemy) <= 200) {
                        enemy.takeDamage(300, 28);
                        let ang = Math.atan2(enemy.y - p.y, enemy.x - p.x);
                        enemy.x += Math.cos(ang) * 200; 
                        enemy.y += Math.sin(ang) * 200; 
                        enemy.applyStatus('stunned', 2000);
                    } else {
                        enemy.applyStatus('slow', 2000);
                        enemy.buffs.slow = Math.min(enemy.buffs.slow, 0.6);
                    }
                    p.addShield(500);
                    p.wenS3Buff = true;
                    shakeAmount = 30;
                    floatTexts.push(new FloatText(p.x, p.y-80, "範圍清場", "white"));
                }, 100); 
            } else {
                p.addShield(300);
                p.wenS3DashBuff = 5000; 
                floatTexts.push(new FloatText(p.x, p.y-80, "火力全開", "gold"));
                let wave = 0;
                let s3Int = setGameInterval(() => {
                    wave++;
                    if (wave <= 3) {
                        let proj = new Projectile(p.x, p.y, p.angle, 15, "gold", 100, p, "🚀", 1.2, null, (e) => {
                            let ang = Math.atan2(e.y - p.y, e.x - p.x);
                            e.x += Math.cos(ang) * 60; e.y += Math.sin(ang) * 60;
                        }, 20, false, false, false, false);
                        proj.trackingTarget = enemy;
                        projectiles.push(proj);
                    } else {
                        clearInterval(s3Int);
                    }
                }, 300);
            }
            return;
        }

        if (p.charIdx === 26) { // Yushan S3
            p.heal(200);
            let currentR = 250;
            p.plantZones.push({ x: p.x, y: p.y, r: currentR, timer: 8000, type: 's3' });
            
            let actualR = currentR * (p.yushanEnhanced ? 1.4 : 1.0);
            if (dist(enemy, p) < actualR) {
                let act = enemy.takeDamage(250, 26);
                if (p.yushanEnhanced) p.heal((act.hpDmg + act.shieldDmg) * 0.2);
                enemy.applyStatus('bound', 2000);
            }
            floatTexts.push(new FloatText(p.x, p.y - 100, "霸王纏繞!", "green"));
            shakeAmount = 30;
            return;
        }

        if (p.charIdx === 25) { // Jingshan S3
            p.truthState = true;
            p.truthTimer = 8000;
            p.truthTick = 0;
            p.truthStunTick = 0;
            floatTexts.push(new FloatText(p.x, p.y-100, "帕拉圖定義！", "purple"));
            return;
        }

        if(p.charIdx === 12) { // Nicholas S3
            if(dist(p, p.target) < 150) {
                 p.target.takeDamage(500, 12); p.target.applyStatus('stunned', 500);
                 p.chewing = true; p.chewingTimer = 2000;
                 // Steal skill
                 let rand = Math.random();
                 if(rand < 0.33) p.stolenSkill = 's1'; else if(rand < 0.66) p.stolenSkill = 's2'; else p.stolenSkill = 's3';
                 // Reset target CD
                 p.target.cd[p.stolenSkill] = 22000; // Force CD
                 floatTexts.push(new FloatText(p.x, p.y-100, "👅", "pink"));
            } else { p.cd.s3 = 0; }
            return;
        }
        if(p.charIdx === 23){
        if(p.uniState > 0){
          p.applyStatus("superArmor", 3000)
          p.addShield(300)
          if(p.uniState == 1){
          p.uniState = 0;
          let angle = p.angle;
          let tx = p.x; let ty = p.y;
          setGameTimeout(()=>{
          p.activeWarning = { type:'circle', r:250, x: tx, y: ty, color: 'rgba(11, 2, 90, 0.8)'};
            setGameTimeout(()=>{
              if(dist({x: p.x, y: p.y}, p.target) < 250){
                let sc = 1;
                let sk = setGameInterval(()=>{if(sc <= 120){sc++; p.target.x += (tx - p.target.x) * 0.1; p.target.y += (ty - p.target.y) * 0.1;}},10) 
                let es = setGameInterval(()=>{if(sc > 120){
                shakeAmount = 50;p.target.takeDamage(700);p.activeWarning = null; clearInterval(sk);clearInterval(es)
                   }})
              } else {
                setGameTimeout(()=> p.activeWarning = null, 350)
              }
            },300)
          },150)
          } else if (p.uniState == 2){
            let aimAngle = p.angle;
            p.uniS1 = true
            p.isCasting = true
            p.activeWarning = { type:'rect', l: 500, h: 250, color: 'rgba(11, 2, 90, 0.8)' }; 
            setGameTimeout(()=>
            {
             let c = 1
             let sh = setGameInterval(()=> {if(c <= 3){
                     c++;
                     p.angle = aimAngle
                     let vX = enemy.x - p.x; let vY = enemy.y - p.y;
                     let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                     let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                     if (localX >= 0 && localX <= 500 && Math.abs(localY) <= 250 + enemy.radius) {
                        enemy.takeDamage(350)
                        p.heal(100)
                     }}},350)
             let eh = setGameInterval(()=> {if(c > 3){p.uniS1 = false; p.isCasting = false; p.activeWarning = null; clearInterval(sh); clearInterval(eh);}}, 200)
            },200)
          } else if(p.uniState == 3){
            p.uniState = 0;
            projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 220, p, "🔥", 1.6, null, (e)=>{p.uniBurn += 1; let c=1; let sb = setGameInterval(()=>{if(c < (p.uniBurn * 15)){c++; p.target.takeDamage(100)}},1000); let eb = setGameInterval(()=> {if(c > (p.uniBurn * 15)){clearInterval(eb); clearInterval(sb)}},10)}, 20, false, false, false, false));
          }
         } else {
            p.cd.s3 = 2000; floatTexts.push(new FloatText(p.x, p.y-100, "暫無宇宙充能！", "blue"));
         }
        }

        if(p.charIdx == 22){
          p.smSuper = true;
          let aimAngle = 0
          if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX)
          projectiles.push(new Projectile(p.x, p.y, aimAngle, 20, "gray", 350 , p, "✋", 2.8, null, 
          (e)=>{
            let en = p.target;
            en.isCasting = true;
            let d = 1
                let df = setGameInterval(()=>{
                d++; 
                let dx = (-p.target.x + p.x) / (51 - d); 
                let dy = (-p.target.y + p.y) / (51 - d);
                en.x += dx; en.y += dy}, 1);
                let de = setGameInterval(()=> {if(d == 50 || dist(p, en) < 50){p.heal(300);clearInterval(df);en.isCasting = false; p.target.applyStatus("stunned", 500);clearInterval(de);}},1)
          }, 20, false, false, false, false))
        }

        if(p.charIdx === 21){
            if(p.divineS2 == 2){
                let d = 1
                let tx = p.target.x, ty = p.target.y; 
                let df = setGameInterval(()=>{
                d++; 
                let dx = (p.target.x - p.x) / (51 - d); 
                let dy = (p.target.y - p.y) / (51 - d);
                p.isCasting = true;
                p.x += dx; p.y += dy}, 1);
                let de = setGameInterval(()=> {if(d == 50){p.divineS2 = 1; clearInterval(df); p.target.takeDamage(150 * p.divineAtk);p.target.applyStatus("divineMark", 0); p.isCasting = false; p.target.applyStatus("stunned", 800);p.heal(300);p.divineS3 = 2;clearInterval(de);}},1)
                let c = 0;
                let sf = setGameInterval(()=> {if(p.divineS3 == 2){c++;p.activeWarning = { type:'circle', r:200, x: tx, y: ty, color: 'rgba(255,255,0,0.6)' };if(dist({x: tx, y: ty}, enemy) < 200){ enemy.takeDamage(20 * p.divineAtk , 1); shakeAmount=5;} }}, 150)
                let se = setGameInterval(()=> {if(c >= 10){clearInterval(sf); p.divineEnh += 3; p.divineAtk += 0.25;clearInterval(se); p.divineS3 = 3;}},1)
                let be = setGameInterval(()=> {if(p.divineS3 == 3){p.activeWarning = null; projectiles.push(new Projectile(p.x, p.y, p.angle, 35, "gray", 0, p, "🟡", 1.6, null, (e)=>{for(let i=0; i<15; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🟡", 10.0));shakeAmount = 20; enemy.applyStatus("glitter", 3500)}, 20, false, false, false, false));setGameTimeout(()=> {p.divineAtk -= 0.25; p.divineS3 = 1;}, 3000);clearInterval(be);}}, 1)
                setGameTimeout(()=> {clearInterval(df)}, 5000)
                setGameTimeout(()=> p.isCasting = false, 5000)
            } else {
                let tx = p.target.x, ty = p.target.y; p.activeWarning = { type:'circle', r:200, x: tx, y: ty, color: 'rgba(255,255,0,0.6)' };
                let dx = (tx - p.x) / 10; 
                let dy = (ty - p.y) / 10;
                p.isCasting = true;
                setGameTimeout(()=>{
                let e = 0
                let df = setGameInterval(()=> {e++; p.x += dx; p.y += dy},10);
                let de = setGameInterval(()=> {if(e >= 10){clearInterval(df);p.target.applyStatus("divineMark", 0);p.isCasting = false;if(dist(p, p.target) < 200){p.target.takeDamage(150 * p.divineAtk);};clearInterval(de);p.divineS3 = 2;}},20)}, 500)
                let c = 0;
                let sf = setGameInterval(()=> {if(p.divineS3 == 2){c++;p.activeWarning = { type:'circle', r:200, x: tx, y: ty, color: 'rgba(255,255,0,0.6)' };if(dist({x: tx, y: ty}, enemy) < 200){ enemy.takeDamage(20 * p.divineAtk , 1); shakeAmount=5;} }}, 150)
                let se = setGameInterval(()=> {if(c >= 10){clearInterval(sf); p.divineEnh += 3; p.divineAtk += 0.15;clearInterval(se); p.divineS3 = 3;}},150)
                let be = setGameInterval(()=> {if(p.divineS3 == 3){setGameTimeout(()=> {p.divineAtk -= 0.15; p.divineS3 = 1;},5000);clearInterval(be);}}, 150)
                setGameTimeout(()=> {clearInterval(df)}, 5000)
                setGameTimeout(()=> p.isCasting = false, 5000)
            }
        }

        if(p.charIdx === 13) { // JingCha S3
            p.heal(500);
            p.cops = [ {x:p.x-30, y:p.y, timer:10000}, {x:p.x+30, y:p.y, timer:10000} ];
            p.assaultStacks += 10; // Boost
            return;
        }
        if (p.charIdx === 9) { // Boke S3
             p.bokeClone = { x: p.x, y: p.y, life: 10000 };
             p.buffs.speed += 0.2;
        }
        else if(p.charIdx === 24){
           p.zhenUltTimer = 5000; // 進入自保狀態 10 秒
           p.blood = 3;            // 血性瞬間滿
           
           shakeAmount = 30;
           floatTexts.push(new FloatText(p.x, p.y - 80, "憐憫的代價！", "red"));
           for(let i=0; i<30; i++) particles.push(new Particle(p.x, p.y, "red", "normal", "🔥", 2.0));
           return;
        }

        if(p.charIdx === 19){
            p.applyStatus("superArmor", 100000)
            p.buffs.slow = 0.00000001;
            p.cd.s2 = 0;
            const joy = p.id===1?p1Touch:p2Touch;
             let aimAngle = p.angle;
             // Manual aim
             p.leoUlt = true;
             p.activeWarning = { type:'rect', l: 400, h: 180, color:'red'};
             let sb = setGameInterval(()=>
               {for(let i=0; i<150; i++) particles.push(new Particle(p.x, p.y, "orange", "normal", "🔊", 10.0));}, 1000
             )

             let sh = setGameInterval(()=>
                     {
                     p.buffs.slow = 0.00000001;
                     if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX);
             p.angle = aimAngle;
             let vX = enemy.x - p.x; let vY = enemy.y - p.y;
             let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
             let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                     if (localX >= 0 && localX <= 400 && Math.abs(localY) <= 180 + enemy.radius) {
                        p.target.takeDamage(125)
                        p.target.buffs.slow = 0.65
                     }
                     
                      }, 200
             )

             let sl = setGameInterval(()=>
             {if(p.soundAmount >= 50){p.soundAmount -= 50}
              if(p.soundAmount >= 1 && p.soundAmount < 50){let hpD = 50 - p.soundAmount; p.soundAmount = 0; p.takeDamage((hpD / 10) * 50)}
              if(p.soundAmount == 0){p.takeDamage(250) ;if(p.hp < 2000){p.leoUlt = false;}}
              if(p.leoUlt == false){ p.buffs.slow = 1.0; p.status.superArmor = 0;clearInterval(sl); clearInterval(sb); clearInterval(sh);p.activeWarning = null;}
             }, 500
             )

        }

        else if (p.charIdx === 10) { // Hanhan S3
             // Absorb phase
             p.isCasting = true; p.applyStatus('superArmor', 3000);
             floatTexts.push(new FloatText(p.x, p.y - 80, "Absorbing...", "pink"));
             
             // 2s delay then release
             setGameTimeout(() => {
                 p.isCasting = false;
                 // 3 waves 1s interval
                 let waveCount = 0;
                 let wi = setGameInterval(() => {
                     waveCount++;
                     let pct = waveCount===1 ? 0.2 : (waveCount===2 ? 0.3 : 0.5);
                     let dmg = p.capacity * pct;
                     
                     // Center on current position, not original position
                     p.activeWarning = { type:'circle', r: 400, x: p.x, y: p.y, color: 'pink' }; 
                     // VISUAL: 100 FLOWERS EXPLOSION
                     for(let i=0; i<20; i++) {
                         let ang = (Math.PI*2 * i) / 20;
                         particles.push(new Particle(p.x, p.y, "pink", "normal", "🌸", 1.0, 15, ang)); 
                     }
                     if(dist(p, p.target) < 400) {
                         p.target.takeDamage(dmg, 10);
                     }
                     if(waveCount >= 3) {
                         clearInterval(wi);
                         p.capacity = 0; p.activeWarning = null; p.heal(500);
                     }
                 }, 1000);
             }, 2000);
        }
        else if (p.charIdx === 11) { // Mars S3
             if(p.energy < 500) { p.cd.s3 = 0; return; }
             
             // Direct lock & fly (No backstep)
             p.isCasting = true; 
             p.isMarsFlying = true; 
             p.applyStatus('superArmor', 5000); // Lock
             p.ultTargetX = p.target.x; 
             p.ultTargetY = p.target.y;
             p.activeWarning = { type:'circle', r: 250, x: p.ultTargetX, y: p.ultTargetY, color: 'orange' };
             p.energyConsumed = p.energy; 
             p.energy = 0;
             p.marsS3State = 0; 
             p.marsS3Timer = 0;
        }
        
        // ... (Existing)
        else if(p.charIdx === 5) { // Jiming Ult
            shakeAmount = 40; p.target.applyStatus('slow', 3000); p.target.buffs.slow = 0.8;
             p.isJimingUlt = true; p.jimingUltTimer = 15000; p.jimingTotalDmg = 0;
             // Spawn on enemy
             p.jimingUltZone = { active: true, x: p.target.x, y: p.target.y, r: 272, timer: 20000 };
             // Snap to edge immediately
             let angleToCenter = Math.atan2(p.y - p.jimingUltZone.y, p.x - p.jimingUltZone.x);
             p.x = p.jimingUltZone.x + Math.cos(angleToCenter) * (p.jimingUltZone.r - 20);
             p.y = p.jimingUltZone.y + Math.sin(angleToCenter) * (p.jimingUltZone.r - 20);
             
             p.addJimingStack(); p.triggerJimingDodge();
             if(dist(p.jimingUltZone, p.target) < 272) { p.target.takeDamage(300, 5); p.target.applyStatus('stunned', 1000); }
        } else if(p.charIdx === 4) { // Swordman S3
             p.isChargingUlt = true; p.isUntouchable = true; p.applyStatus('superArmor', 1500);
             p.isCasting = false; floatTexts.push(new FloatText(p.x, p.y - 80, "蓄力中!", "white"));
             p.activeWarning = { type: 'rect', l: 550, h: 300, color: 'rgba(0,191,255,0.4)' };
             const joy = p.id === 1 ? p1Touch : p2Touch;
             let dashAng = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) dashAng = Math.atan2(joy.joyY, joy.joyX);
             p.ultLockedAngle = dashAng;
             setGameTimeout(() => { 
                 p.isChargingUlt = false; 
                 p.isCasting = false; 
                 p.activeWarning = null; 
                 p.isUntouchable = false;
                 let tx = p.x + Math.cos(p.ultLockedAngle) * 550;
                 let ty = p.y + Math.sin(p.ultLockedAngle) * 550;
                 p.x = tx; p.y = ty;
                 let vX = p.target.x - p.x, vY = p.target.y - p.y;
                 let localX = vX * Math.cos(-p.ultLockedAngle) - vY * Math.sin(-p.ultLockedAngle);
                 let localY = vX * Math.sin(-p.ultLockedAngle) + vY * Math.cos(-p.ultLockedAngle); 
                 if(localX >= -550 && localX <= 0 && Math.abs(localY) <= 150 + p.target.radius) { 
                     let dmg = 550 + (p.maxHp - p.hp) * 0.78; 
                     let cr = p.calculateCrit(dmg); 
                     p.target.takeDamage(cr.damage, 4, cr.isCrit); 
                     p.heal(cr.damage * 0.15); p.addCombo(); 
                     shakeAmount = 60; for(let i=0; i<30; i++) particles.push(new Particle(p.target.x, p.target.y, "cyan", "normal", "🩵", 1.0, 1.2)); 
                     
                 } else {
                         p.heal(500); 
                         p.missBuffTimer = 5000; 
                         floatTexts.push(new FloatText(p.x, p.y - 100, "MISS BONUS!", "cyan", 30)); 
                     
                 }
                 }, 1200);
        } else if(p.charIdx === 0) {
          if(dist(p, p.target) > 250) {
            p.cd.s3 = 0;
            floatTexts.push(new FloatText(p.x, p.y-80, "No Target!", "gray"));
            return;
          }
          p.isCasting = true; 
          p.x = p.target.x - Math.cos(p.angle)*60;
          p.y = p.target.y - Math.sin(p.angle)*60; 
          p.activeWarning = { type:'circle', r: 150, color: 'rgba(75,0,130,0.5)' }; 
          p.target.applyStatus('superStunned', 1100); // 使用正確的 stunned
          let c = 0; let si = setGameInterval(() => { 
            c++; 
            let act = p.target.takeDamage(400, 0); 
            p.heal(act.hpDmg + act.shieldDmg*0.5); 
            shakeAmount = 20; 
            if(c >= 3) { 
              clearInterval(si); p.isCasting = false; p.activeWarning = null;
            } 
          }, 350); 
        }
        else if(p.charIdx === 1) { if(!p.taiS1Active){p.isUntouchable = true; p.isCasting = true; p.buffs.speed = 4.0; p.activeWarning = { type:'circle', r:120, color:'rgba(255,165,0,0.4)' }; let c = 0; let iInt = setGameInterval(() => { c++; p.x += (p.id===1?p1Touch.joyX:p2Touch.joyX)*p.speed*4; p.y += (p.id===1?p1Touch.joyY:p2Touch.joyY)*p.speed*4; if(c%30===0 && dist(p, p.target)<120) {p.target.takeDamage(80, 1);p.flame += 10} if(c > 200) { clearInterval(iInt); p.isUntouchable = false; p.isCasting = false; p.stateTimer = 8000; p.buffs.atk = 1.2; p.taiUltActive = true; p.cd.s1 = 0; p.cd.s2 = 0; floatTexts.push(new FloatText(p.x, p.y-100, "Refreshed!", "gold")); } }, 16); }else{p.cd.s3 = 0;}}
        else if(p.charIdx === 2) { const tx = p.target.x, ty = p.target.y; p.activeWarning = { type:'circle', r:120, x: tx, y: ty, color: 'rgba(255,255,0,0.6)' }; setGameTimeout(() => { for(let i=0; i<15; i++) particles.push(new Particle(tx, ty, "gold", "normal", "⚡", 1.0, 2.0)); if(dist({x: tx, y: ty}, p.target) < 120) { p.target.takeDamage(600, 2); p.applySlow(0.4); p.cd.s1 = 0; p.cd.s2 = 0; shakeAmount = 20; floatTexts.push(new FloatText(p.x, p.y-80, "Refreshed!", "gold")); } p.activeWarning = null; }, 1000); }
        else if(p.charIdx === 3) {
            let rageUsed = p.isRageMode ? 3 : p.rage; const targetX = p.target.x, targetY = p.target.y; p.isCasting = true;
            p.activeWarning = { type:'circle', r:252, x: targetX, y: targetY, color:'rgba(255,0,0,0.7)' }; 
            p.isUntouchable = true; p.applyStatus('superArmor', 2000); 
            setGameTimeout(() => { 
                p.isVisible = false; 
                setGameTimeout(() => { 
                    p.x = targetX; p.y = targetY; 
                    p.isVisible = true; p.isCasting = false; 
                    p.isUntouchable = false; p.activeWarning = null; 
                    if(p.isRageEnh == true){p.addShield(p.rage*150 + 150);} else { p.addShield(p.rage*150);}
                    shakeAmount = 60; p.rage = 0; 
                    p.isRageMode = false; p.buffs.atk = 1.0;
                    if(dist(p, p.target) < 252) { 
                        if(p.isRageEnh == false){p.target.takeDamage(800 * (1 + rageUsed * 0.375), 3); }
                        else {p.target.takeDamage(1100 * (1 + rageUsed * 0.375), 3); }
                        p.target.applyStatus('stunned', 1500); p.target.applyStatus('slow', 3000); 
                        p.target.buffs.slow = 0.4;
                        if (rageUsed >= 3 && p.target.hp <= 0) {
                            showAchievement("山丘之王！", "220, 20, 60", "#ffd700");
                        }
                    } 
                }, 1200); 
            }, 300);
        }
        else if(p.charIdx === 6) { if(p.commanderMode) { let count = p.soldiers.length; p.heal(count * 300); p.soldiers = []; p.commanderMode = false; floatTexts.push(new FloatText(p.x, p.y-100, "Retreat & Heal", "green")); }
             else { p.commanderMode = true; p.stateTimer = 20000; p.cd.s3 = 60000; p.soldiers.forEach(s => s.type = 'soldier'); let baseAngle = p.angle; let perpAngle = baseAngle + Math.PI/2; let cx = p.x + 60 * Math.cos(baseAngle); let cy = p.y + 60 * Math.sin(baseAngle); let count = p.soldiers.length; let spacing = 40; p.soldiers.forEach((s, i) => { let offset = -((count-1)*spacing)/2 + i * spacing; s.x = cx + Math.cos(perpAngle) * offset; s.y = cy + Math.sin(perpAngle) * offset; }); p.addShield(120 * p.soldiers.length); floatTexts.push(new FloatText(p.x, p.y-100, "ATTACK!", "purple")); } }
        else if(p.charIdx === 7) { if(dist(p, p.target) > 180) { p.cd.s3 = 0; floatTexts.push(new FloatText(p.x, p.y-80, "Too Far!", "gray")); return; } p.isGrappling = true; p.target.isGrappling = true; p.isCasting = true; let spins = 0; let spinInt = setGameInterval(() => { spins++; p.target.x = p.x + 50 * Math.cos(spins * 0.5); p.target.y = p.y + 50 * Math.sin(spins * 0.5); if(spins > 30) { clearInterval(spinInt); p.isGrappling = false; p.target.isGrappling = false; p.isCasting = false; let throwAng = p.angle; p.target.x += 150 * Math.cos(throwAng); p.target.y += 150 * Math.sin(throwAng); p.target.takeDamage(495, 7); p.target.applyStatus('stunned', 1000 + (p.funds/20)*500); if(p.funds > 0) p.target.heal(200); p.funds = 0; p.micahEnhanced = true; for(let i=0; i<50; i++) particles.push(new Particle(p.target.x, p.target.y, "white", "normal", "🦷", 1.0)); } }, 30); }
        else if(p.charIdx === 8) { let totalLost = p.damageTakenHistory.reduce((acc, d) => acc + d.amount, 0); p.heal(totalLost * 0.8); if(p.target.wounds > 0) p.heal(p.target.wounds * 200); p.stateTimer = 5000; }
        else if(p.charIdx === 14) { if(dist(p, p.target) > 250) { p.cd.s3 = 0; floatTexts.push(new FloatText(p.x, p.y-80, "距離過遠!", "green")); return; } p.isCasting = false; p.isUntouchable = true; p.healBuff = 3 ;p.forestUlt = true;p.target.applyStatus('stunned', 1000); let angleTo = Math.atan2(p.target.y - p.y, p.target.x - p.x); p.x = p.target.x - 60 * Math.cos(angleTo); p.y = p.target.y - 60 * Math.sin(angleTo); shakeAmount = 0; let count = 0; let si = setGameInterval(() => { count++; if(p.hp > 0 && p.target.hp > 0) { let act = p.target.takeDamage(300, 0); let healAmt = (act.hpDmg + act.shieldDmg) * 0.9; p.cd.s1 = 0; p.cd.s2 = 0;} if(count >= 1) { clearInterval(si); p.isCasting = false; p.isUntouchable = false; p.buffs.atk = 1.3;} }, 0); for(let i=0; i<10; i++) {
                         let ang = (Math.PI*2 * i) / 1;
                         particles.push(new Particle(p.x, p.y, "green", "normal", "", 1.0, 4, ang)); 
        }setGameTimeout(() => {p.buffs.atk = 1, p.heal(300), floatTexts.push(new FloatText(p.x, p.y - 80, "叢林眷顧！", "green"));p.healBuff = 1; p.forestUlt = false; p.activeWarning = { type:'circle', r:200, color:'green' }; if (dist(p, p.target) < 200){p.target.takeDamage(80, 1); p.target.applyStatus('disarmed', 2000);};}, 5000);}
        else if(p.charIdx === 15) {p.shield = p.shield /2; p.heal(p.shield /2);p.stoneS3 = true; setGameTimeout(() => p.stoneS3 = false, 5000);}
        
        else if(p.charIdx === 18) {
            if(p.hsUltPhase == 1){
              p.cd.s3 = 0;
              p.hsUltPhase += 1
              const joy = p.id===1?p1Touch:p2Touch;
              let aimAngle = p.angle; 
              if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "❄️")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 120);p.addShield(300); setGameTimeout(() => { if(dist(p, enemy) > 250) {p.heal(450);floatTexts.push(new FloatText(p.x, p.y-100, "轉移成功!", "white"));} p.activeWarning = null;}, 0);
            } else {
              p.activeWarning = {type:'rect', l:800, h:5, color: 'red'} 
              p.hsMoveLock = true
              p.isCasting = true
              const joy = p.id===1?p1Touch:p2Touch;
              let aimAngle = p.angle;
              p.commLockDir = aimAngle;
             if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX);
             let wave = 0;
             let wi = setGameInterval(() => {
                 wave++;
                 if(wave <= 17) {
                     projectiles.push(new Projectile(p.x, p.y, p.angle, 22, "gray", 50 + p.ultBuff, p, "🟣", 0.7, null,(e)=> {p.ultBuff += 5}));
                 } 
                  if(wave == 18) {
                    projectiles.push(new Projectile(p.x, p.y, p.angle, 22, "gray", 75 + p.ultBuff, p, "❄️", 0.7, null,(e)=> {e.applyStatus("    frozen", 300)}));
                     p.hsMoveLock = false;
                     p.isCasting = false;
                     p.ultBuff = 70;
                     p.hsUltPhase = 1;
                     p.activeWarning = null;
                     setGameTimeout(() => {if(p.ammo < 4){p.ammo = 4}; p.cd.s1 = 0; p.cd.s2 = 0;}, 0)
                } 
             }, 100);
             return;
            }
        }
        
        else if(p.charIdx === 16) {
            p.isCasting = true;
            floatTexts.push(new FloatText(p.x, p.y - 80, "正在飲用能量飲料...", "green"));
            setGameTimeout (() =>
            {
             p.isCasting = false;
             p.fightingState = true;
             p.target.buffs.slow = 0.65;
             p.target.applyStatus("slow", 2000)
             p.heal(380);
             p.addShield(250);
             let wave = 0;
             let wi = setGameInterval(() => {
                 wave++;
                 if(p.fightStacks <= 4){
                if(wave == 1){
                p.applyStatus("superArmor", 2400);   
                }
                 else if(wave <= 21) {
                     // 3 waves
                    p.activeWarning = { type:'rect', l: 180, h: 100, color:'rgba(2, 94, 0, 1)'}; setGameTimeout(() => { if(dist(p, enemy) < 180) {p.heal(30);enemy.takeDamage(50, 1);shakeAmount=12; if(p.shiliLifelineActive) p.heal(100*0.8); } p.activeWarning = null; }, 100); 
                 } else {
                     // Explosion
                     clearInterval(wi); p.activeWarning = null;
                     p.activeWarning = { type:'circle', r:185, color:'rgba(2, 94, 0, 1)' }; if (dist(p, p.target) < 185){p.target.applyStatus('stunned', 1500 + 100 * p.fightStacks);}p.fightStacks = 1;p.fightingState = false;
                     floatTexts.push(new FloatText(p.x, p.y - 80, "怒吼！", "green"));
                 }
                }
                else if(p.fightStacks > 4){
                if(wave == 1){
                p.applyStatus("superArmor", 4200);   
                floatTexts.push(new FloatText(p.x, p.y - 80, "腎上腺素飆升！", "red"));
                }
                 else if(wave <= 36) {
                     // 3 waves
                    p.activeWarning = { type:'rect', l: 180, h: 100, color:'rgba(2, 94, 0, 1)'}; setGameTimeout(() => { if(dist(p, enemy) < 180) {p.heal(35);enemy.takeDamage(50, 1);shakeAmount=12; if(p.shiliLifelineActive) p.heal(100*0.8); } p.activeWarning = null; }, 100); 
                 } else {
                     // Explosion
                     clearInterval(wi); p.activeWarning = null;
                     p.activeWarning = { type:'circle', r:185, color:'rgba(2, 94, 0, 1)' }; if (dist(p, p.target) < 185){p.target.applyStatus('stunned', 2000 + 100 * p.fightStacks);}p.fightStacks = 2;p.fightingState = false;
                     floatTexts.push(new FloatText(p.x, p.y - 80, "狂戰士怒吼！", "red"));
                 }
                }
             }, 120);
             return;}, 750)
        }
        else if(p.charIdx === 20){
            if(p.holdBall == false){
              p.addShield(200)
              if(p.jlauPerformance < 3){
                p.jLauUlt = true;
                p.jlauPerformance = 3
                for(let i=0; i<12; i++) {particles.push(new Particle(p.x, p.y, "orange", "normal", "🤩", 42.5))}
                setGameTimeout(()=> {p.jlauPerformance = 3;p.jLauUlt = false}, 10000)
              } else if(p.jlauPerformance >= 3 && p.jlauPerformance < 5 ){
                 p.jlauPerformance =5
                 p.jLauUlt = true;
                for(let i=0; i<12; i++) {particles.push(new Particle(p.x, p.y, "orange", "normal", "🤩", 42.5))}
                setGameTimeout(()=> {p.jLauUlt = false; p.jlauPerformance = 3}, 10000)
              } else if(p.jlauPerformance == 5){
                p.jLauBuff = 1.5;
                p.jLauUlt = true;
                p.heal(300)
                setGameTimeout(()=> {p.jLauUlt = false; p.jLauBuff = 1}, 10000)
                for(let i=0; i<12; i++) {particles.push(new Particle(p.x, p.y, "orange", "normal", "🤩", 42.5))}
              }
            } else {
              p.applyStatus("superArmor", 5000)
              p.heal(380 * p.jlauPerformance);
              p.jlauPerformance = 2;
              for(let i=0; i<12; i++) {particles.push(new Particle(p.x, p.y, "orange", "normal", "🥳", 42.5))}
            }
        }

       else if(p.charIdx === 17){
                 let enemy = p.target;
                 if(p.cd.s1 > 0 && p.cd.s2 > 0 && p.hp < 1440){
                 p.aWave = true;
                 for(let i=0; i<250; i++) particles.push(new Particle(p.x, p.y, "orange", "normal", "🌊", 3.0, 5, 1000));
                p.heal(500);
                setGameTimeout(()=>
                {if(dist(p, enemy) < 100){
                  p.addShield(600);
                  enemy.takeDamage(1500);
                  p.applyStatus("chill", 10000 + p.chillTimer)
                  p.chillTimer += 10000;
                  shakeAmount = 50;
                  
                }
                else if(dist(p, enemy) > 100 && dist(p, enemy) <= 200){
                  enemy.takeDamage(1200);
                  p.applyStatus("chill", 8000 + p.chillTimer)
                  p.chillTimer += 8000;
                  p.addShield(400);
                  shakeAmount = 40;
                }
                else if(dist(p, enemy) > 200 && dist(p, enemy) <= 300){
                  enemy.takeDamage(1000);
                  p.applyStatus("chill", 6500 + p.chillTimer)
                  p.chillTimer += 6000;
                  p.addShield(300);
                  shakeAmount = 30;
                }
                else if(dist(p, enemy) > 300 && dist(p, enemy) <= 500){
                  enemy.takeDamage(800);
                  p.applyStatus("chill", 5000 + p.chillTimer)
                  p.chillTimer += 5000;
                  p.addShield(200);
                  shakeAmount = 20
                }
                else if(dist(p, enemy) > 500){
                  enemy.takeDamage(500);
                  p.applyStatus("chill", 3000 + p.chillTimer)
                  p.chillTimer += 3000;
                  shakeAmount = 10
                }
             }
                ,0)

                setGameTimeout(()=> p.aWave = false,1200)

               }
               else{
                 floatTexts.push(new FloatText(p.x, p.y - 80, "你仍足夠冷靜，無法開啓大技能", "white"));
                p.cd.s3 = 0; return;
               }
         }else if (p.charIdx === 27) { // 康絲特斯 (Constance) S3: 魅力四射
            p.consS3Active = true;
            p.consS3Timer = 8000; // 範圍持續 8 秒
            
            // 重置所有計時器，確保效果精準觸發
            p.consS3TickDmg = 0;
            p.consS3TickHeal = 0;
            p.consS3TickPull = 0;
            
            // 施放時的視覺與文字特效
            floatTexts.push(new FloatText(p.x, p.y - 80, "魅力四射！", "pink"));
            shakeAmount = 20; // 螢幕震動
            
            // 爆發出大量愛心粒子
            for (let i = 0; i < 30; i++) {
                let ang = Math.random() * Math.PI * 2;
                let spd = 5 + Math.random() * 10;
                particles.push(new Particle(p.x, p.y, "pink", "normal", "❤️", 1.5, 1.0, spd, ang));
            }
        }
    
    }
