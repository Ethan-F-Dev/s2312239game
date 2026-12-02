    function castS1(p) {
        const enemy = p.target;
        p.color = CHAR_DATA[p.charIdx].color;
        if(p.cd.s1 > 0) return;
        if(p.cd.s1 > 0 || (p.isLock && !p.isChargingUlt) || p.status.disarmed > 0 || p.hp <= 0) if(p.charIdx != 52) return;
        if(p.charIdx === 8 && p.shiliS1Lock) return;
        p.cd.s1 = CHAR_DATA[p.charIdx].s1Cd;
        p.speed = CHAR_DATA[p.charIdx].speed;
        if(p.charIdx === 6 && p.commanderMode) p.cd.s1 = 4000;
        const joy = p.id === 1 ? p1Touch : p2Touch;
    
    if(p.charIdx === 55){
        p.addShield(200); // 獲得200點護盾
        floatTexts.push(new FloatText(p.x, p.y-50, "🛡️ 護盾+200!", "cyan"));
        let c = 0
        let sk = setGameInterval(()=> {if(c <= 10){c++; shakeAmount = 10}else{clearInterval(sk)}},50)
        setGameTimeout(() => {
            p.activeWarning = null;
            if(dist(p, enemy) < 350) {
                let angleToTarget = Math.atan2(enemy.y - p.y, enemy.x - p.x);
                let angleDiff = Math.abs(angleToTarget - p.angle);
                if(angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
                
                if(angleDiff <= Math.PI/2.5) {
                    enemy.applyStatus('slow', 5000, 0.2); // 80% 緩速 (保留20%速度)
                    // 增加技能冷卻 3 秒
                    if(enemy.cd) {
                        enemy.cd.s1 += 3000; enemy.cd.s2 += 3000; enemy.cd.s3 += 3000;
                    }
                    
                }
            }
        }, 500);
    }
    
    if(p.charIdx === 54){
        for (let i = -1; i <= 1; i++) {
                    projectiles.push(new Projectile(p.x, p.y, p.angle + i*0.4, 20, "lightgreen", 100 * p.buffs.atk, p, "💠", 1.5, 600, (e) => {
                        if(p.nianCrit == true){
                           if(p.target.charIdx == 44){
              
                           } else {
                           let dmg = p.target.maxHp * 0.02
                           enemy.trueDamage(dmg)
                        }
                            
                           }
                        p.nianCount += 1
                        if (p.nianCount >= 2){
                            if(p.nianRefresh == true){
                                p.nianCount = 0
                                p.cd.s1 = 500
                                p.nianRefresh = false
                            } else {
                                p.nianCount = 0
                                p.nianRefresh = true
                            }
                        }
                    }, 20, false, false, false, true)); // true 為穿透
                }
                setGameTimeout(()=> p.nianCount = 0, 499)
    }
    
    if(p.charIdx === 53){
        const joy = p.id === 1 ? p1Touch : p2Touch;
            let isStationary = Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1;
            
        if(! isStationary ){
        if(p.mbState == 1){
        p.applyStatus("losegrip", 1800)
        p.applyStatus("disarmed", 1800)
        let c = 0
        let s = setGameInterval(() =>{
        if(c<10){c++; projectiles.push(new Projectile(p.x, p.y, p.angle, 30, "yellow", 60 * p.buffs.atk, p, "", 1.2, false, (e) => {
            if (p.mbPineapple != true){
                p.mbMango += 1
            } else {
                enemy.trueDamage(12 * p.buffs.atk)
            }
            p.heal(14 * p.buffs.atk)
        }, 25))
     } else {
         clearInterval(s)
     }
     }, 180)
    } else {
        p.color = "#F5D356"
        p.speed = 5.25
        p.mbEnh += 1
        setGameTimeout(()=> p.speed = 3.5, 2000)
    }
        } else {
            floatTexts.push(new FloatText(p.x, p.y - 80, p.mbState === 1 ? "切換至霰彈！" : "切換至遠程！", "orange"));
            p.cd.s1 = 0;
          if(p.mbState == 1){
              p.mbState = 2
              p.color = "#F5D356"
          } else {
              p.mbState = 1
              p.color = "#EB7344"
          } 
        }
    }
    
    if(p.charIdx === 52){
        p.axePassive()
        p.speed = 4.2
        p.axeEnh = true
        shakeAmount = 20
        setGameTimeout(()=> {p.speed = 3.0;},2000)
    }
    
    if(p.charIdx === 51){
        if(p.makS3State == true){p.cd.s1 = 2000}
        setGameTimeout(() => { projectiles.push(new Projectile(p.x, p.y, p.angle, 55, "gold", 200 * p.buffs.atk, p, "", 300, null, (e)=>{e.buffs.slow = 0.4; setGameTimeout(()=> enemy.takeDamage(makRandom * p.buffs.atk), 2000)}, false, false, false, false, true)); }, 50);
        let makRandom = Math.floor(Math.random() * (100 - 50 + 1)) + 100;
    }

    if(p.charIdx === 50){
        if(p.moonPower >= 15){
            if(p.moonPower < 50){
                p.moonPower -= 15;
                projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 135, p, "🌙", 1.5, 450, (e) => {
                    p.heal(135)                  
                }, 25, false, false, false, true));
            } else {
                p.moonPower -= 15;
                projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 135, p, "🌙", 1.5, 450, (e) => {
                    p.heal(135);
                    let d = CHAR_DATA[p.id];
                    let enemyOrginalSpeed = d.speed;
                    enemy.buffs.slow = 0.66;
                    enemy.speed = enemy.speed / 1.5;
                    setGameTimeout(()=> enemy.speed = enemyOrginalSpeed, 1500)
                }, 25, false, false, false, true));
            }
        } else {
            floatTexts.push(new FloatText(p.x, p.y - 80, "戰意值不足！", "yellow"));
        }
    }

    if(p.charIdx === 49){
        p.cd.atk = 0;
        p.isTransparent = false;
        p.riseTrans = false;
        let aimAngle = p.angle;
        if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; 
        let tx = p.x + Math.cos(aimAngle)*150, ty = p.y + Math.sin(aimAngle)*150; 
        let sInt = setGameInterval(() => { 
            p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2;
            }, 16);
            setGameTimeout(() => clearInterval(sInt), 150);
            p.speed = 5.5; 
            p.riseEnh = true; 
            setGameTimeout(()=> p.speed = 3.7, 3000) 
    }

    if(p.charIdx === 48){
        p.activeWarning = { type:'rect', l: 250, h: 60}; 
        setGameTimeout(() => { if(dist(p, enemy) < 350) { let startX = enemy.x, startY = enemy.y; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "💥")); }; enemy.applyStatus("stunned", 1000); enemy.takeDamage(200 + (p.yinFuel * 1.1), 1);shakeAmount=5;} p.activeWarning = null; }, 100); 
    }

    if(p.charIdx === 47){
    p.musicEnh = true;
    p.activeWarning = { type:'circle', r: 150, x: p.x, y: p.y, color: '#5091FA' }; 
    setGameTimeout(()=>{ p.activeWarning = null; if(dist(p, p.target) < 150) { p.heal(50); p.musicNotes += 6; p.target.takeDamage(218, 10); } }, 100);   
    }

    if(p.charIdx === 46){
      let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
      aimAngle = Math.atan2(joy.joyY, joy.joyX); 
	  p.angle = aimAngle; 
	  let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250; 
	  let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.15; p.y += (ty - p.y)*0.15; }, 16); 
	  setGameTimeout(() => {clearInterval(sInt)}, 150);

		setGameTimeout(()=>{
			p.activeWarning = { type:'sector', r: 175, ap: Math.PI/1, color: 'rgba(255, 0, 0, 0.6)' }; 
            setGameTimeout(() => { 
                p.activeWarning = null; 
                if(dist(p, enemy) < 175) { 
                    let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); 
                    let diff = Math.abs(ang - p.angle); 
                    if(diff > Math.PI) diff = 2*Math.PI - diff; 
                    if(diff < Math.PI/2) {
                        p.target.takeDamage(221)
						p.cd.s2 -= 2000;
						p.kCanHeal = false;
						floatTexts.push(new FloatText(p.x, p.y - 80, "重傷！", "red"));
						setGameTimeout(()=> p.kCanHeal = true, 1500)
                    }
                }
            }, 100);}
					   ,500)
    }

    if(p.charIdx === 45){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 150, p, "⬜️", 1.5, 600, (e) => {
                        e.applyStatus("high", 5000)
                        p.heal(100);
                        p.addShield(100);                    
        }, 25));
    }

    if(p.charIdx === 44){
        if(p.ySuper == false){p.yProtection -= 5;}
        for(let i=0; i<25; i++) {
                let spread = (Math.random() - 0.5) * (Math.PI / 0.5); 
                let speed = 38 + Math.random() * 12;
                let range = 1250 + Math.random() * 150;
                projectiles.push(new Projectile(p.x, p.y, p.angle + spread, speed, "silver", 24, p, "💧", 1.2, range, (e) => { if(p.yProtection <= 99){p.yProtection += 2}; p.target.buffs.slow = 0.4; }, 10, false, false, false, true));
            }
            return;
    }

	if (p.charIdx === 43) {
            p.cd.s1 = 5500;
            p.dxEnhancedAtk += 1; 
            
            const joy = p.id === 1 ? p1Touch : p2Touch;
            let isStationary = Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1;
            
            if (isStationary) {
                p.dxState = p.dxState === 0 ? 1 : 0;
                floatTexts.push(new FloatText(p.x, p.y - 80, p.dxState === 0 ? "🗡️ 單刀" : "⚔️ 雙刀", "red"));
                shakeAmount = 5;
            } else {
                p.isCasting = true;
                let aimAngle = Math.atan2(joy.joyY, joy.joyX);
                let tx = p.x + Math.cos(aimAngle) * 180;
                let ty = p.y + Math.sin(aimAngle) * 180;
                
                let sInt = setGameInterval(() => { 
                    p.x += (tx - p.x) * 0.2; p.y += (ty - p.y) * 0.2; 
                    particles.push(new Particle(p.x, p.y, "red", "normal", "", 1.0));
                }, 16);
                setGameTimeout(() => { clearInterval(sInt); p.isCasting = false; }, 150);
            }
            return;
        }
	if (p.charIdx === 42) {
            p.cd.s1 = 3000;
            p.slState = p.slState === 0 ? 1 : 0; 
            p.cd.s2 = 0; // 刷新二技能
            
            p.isCasting = true;
            const joy = p.id === 1 ? p1Touch : p2Touch;
            // 💡 改動：依照搖桿方向推進
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            let tx = p.x + Math.cos(aimAngle)*120, ty = p.y + Math.sin(aimAngle)*120;
            
            let sInt = setGameInterval(() => { 
                p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; 
                particles.push(new Particle(p.x, p.y, "lime", "normal", "", 1.0));
            }, 16);
            
            setGameTimeout(() => { clearInterval(sInt); p.isCasting = false; }, 150);
            
            floatTexts.push(new FloatText(p.x, p.y - 80, p.slState === 0 ? "黏性型態" : "無黏型態", "lime"));
            return;
        }
	if (p.charIdx === 41) {
            p.cd.s1 = 5000;
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            
            // 向前突進
            p.isCasting = true;
            let dashSpeed = 20;
            let dashes = 0;
            let dashInt = setGameInterval(() => {
                p.x += Math.cos(aimAngle) * dashSpeed;
                p.y += Math.sin(aimAngle) * dashSpeed;
                
                let mapRight = typeof width !== 'undefined' ? width : 2000;
                let mapBottom = typeof height !== 'undefined' ? height : 2000;
                p.x = Math.max(0, Math.min(mapRight, p.x));
                p.y = Math.max(0, Math.min(mapBottom, p.y));
                
                particles.push(new Particle(p.x, p.y, "gray", "normal", "", 1.0));
                dashes++;
                if (dashes >= 15) { clearInterval(dashInt); p.isCasting = false; }
            }, 16);
            
            // 立刻切換自身型態
            p.nhIsRanged = !p.nhIsRanged;
            floatTexts.push(new FloatText(p.x, p.y - 80, p.nhIsRanged ? "型態：遠程" : "型態：近戰", "purple"));
            return;
        }
	if (p.charIdx === 40) {
            let tx = p.target.x;
            let ty = p.target.y;
            
            if (p.zzS1Phase === 1 || p.zzS1Phase === 2) {
                // 一至二段：110px 藍色預警方塊 (需偏移 55 讓它置中)
                p.activeWarning = { type: 'rect', l: 110, h: 110, angle: 0, color: 'rgba(135, 206, 250, 0.4)', x: tx - 55, y: ty };
                
                setGameTimeout(() => {
                    p.activeWarning = null;
                    
                    // 方形範圍判定
                    let dx = Math.abs(p.target.x - tx);
                    let dy = Math.abs(p.target.y - ty);
                    
                    if (dx <= 55 + p.target.radius && dy <= 55 + p.target.radius) {
                        p.target.takeDamage(110 * p.buffs.atk, 40);
                        p.target.applyStatus('slow', 2000);
                        p.target.buffs.slow = Math.min(p.target.buffs.slow, 0.25); // 緩速 75%
                        
                        p.zzS1Phase++;
                        p.zzS1ComboTimer = 3000; // 3 秒內施放下一段
                        p.cd.s1 = 500; // 命中刷新，不扣冷卻 
                       floatTexts.push(new FloatText(p.x, p.y - 80, `連段 ${p.zzS1Phase-1}`, "cyan"));
                    } else {
                        p.zzS1Phase = 1;
                        p.cd.s1 = 6000; // 未命中進入冷卻
                    }
                    
                    // 方塊落下特效
                    for(let i=0; i<15; i++) particles.push(new Particle(tx + (Math.random()-0.5)*110, ty + (Math.random()-0.5)*110, "cyan", "normal", "🧊", 1.5));
                }, 200);
                
            } else if (p.zzS1Phase === 3) {
                p.activeWarning = { type: 'circle', r: 80, color: 'rgba(135, 206, 250, 0.3)', x: tx, y: ty };
                
                // 三段：召喚「一個」巨大、半透明、靜止滯空的 💠 (傳入 speed=0, angle=0 讓它完全靜止)
                particles.push(new Particle(tx, ty - 80, "cyan", "normal", "💠", 0.6, 5.0, 0, 0));
                
                setGameTimeout(() => {
                    p.activeWarning = null;
                    
                    // 0.5 秒後落下：補上落地的實體 💠 與爆發特效
                    particles.push(new Particle(tx, ty, "cyan", "normal", "💠", 0.9, 5.0, 0, 0));
                    for(let i=0; i<25; i++) particles.push(new Particle(tx, ty, "cyan", "normal", "💥", 2.0));
                    
                    if (dist(p.target, {x: tx, y: ty}) <= 80 + p.target.radius) {
                        p.target.takeDamage(200 * p.buffs.atk, 40);
                        p.target.applyStatus('stunned', 1000); // 2秒暈眩
                        shakeAmount = 25;
                    }
                    
                    p.zzS1Phase = 1;
                    p.cd.s1 = 6000; // 第三段打出後，開始進入冷卻
                }, 500); // 滯空 0.5 秒後落下
            }
            return;
        }
	if (p.charIdx === 39) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let projX = p.x, projY = p.y;
            let speed = 20, state = 'out', traveled = 0;
            p.isCasting = true;
            
            let s1Int = setGameInterval(() => {
                if (state === 'out') {
                    projX += Math.cos(aimAngle) * speed; projY += Math.sin(aimAngle) * speed; traveled += speed;
                    if (traveled >= 250) state = 'return';
                } else if (state === 'return') {
                    let retAngle = Math.atan2(p.y - projY, p.x - projX);
                    projX += Math.cos(retAngle) * speed; projY += Math.sin(retAngle) * speed;
                    
                    if (Math.hypot(p.x - projX, p.y - projY) <= speed * 1.5) {
                        clearInterval(s1Int); p.isCasting = false; p.ynEnhancedAtk++;
                        floatTexts.push(new FloatText(p.x, p.y - 80, "強化普攻+1", "orange"));
                        return;
                    }
                }

                // 修改視覺：使用 "▬" 呈現打橫長方體的拖尾
                particles.push(new Particle(projX, projY, "orange", "normal", "▬", 1.5, 1.5));
                
                // 接觸敵人拉扯判定
                if (Math.hypot(p.target.x - projX, p.target.y - projY) <= 150 + p.target.radius) {
                    let pullAng = Math.atan2(p.y - p.target.y, p.x - p.target.x);
                    p.target.x += Math.cos(pullAng) * 8 * timeScale;
                    p.target.y += Math.sin(pullAng) * 8 * timeScale;
                }
            }, 16);
            return;
        }
	if (p.charIdx === 38) {
            // 切換型態 (0->1 或 1->0)
            p.docStance = p.docStance === 0 ? 1 : 0;
            p.docEnhancedAtk = true;  // 下一次普攻強化
            p.docS1SpeedTimer = 3000; // 暫時上升 60% 速度持 3 秒
            
            let stanceName = p.docStance === 0 ? "傷害型態" : "恢復型態";
            let color = p.docStance === 0 ? "#1E3A8A" : "#2E8B57";
            floatTexts.push(new FloatText(p.x, p.y - 80, `切換: ${stanceName}`, color));
            
            // 附近小範圍造成 100 點範圍傷害
            p.activeWarning = { type: 'circle', r: 120, color: 'rgba(255, 255, 255, 0.4)', x: p.x, y: p.y };
            setGameTimeout(() => {
                p.activeWarning = null;
                if (Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 120 + p.target.radius) {
                    p.target.takeDamage(100 * p.buffs.atk, 38);
                }
                for(let i=0; i<20; i++) particles.push(new Particle(p.x, p.y, color, "normal", "💥", 1.2));
            }, 100);
            return;
        }
	if (p.charIdx === 37) {
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            p.isCasting = true; p.applyStatus('superArmor', 150);
            
            // 強化狀態：獲得200點護盾
            if (p.tlS2Timer > 0) {
                p.addShield(200);
            }
            
            let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250;
            let hit = false;
            let sInt = setGameInterval(() => { 
                p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; 
                particles.push(new Particle(p.x, p.y, "gray", "normal", "💨", 1.0));
                
                if (!hit && dist(p, p.target) <= 60 + p.target.radius) {
                    hit = true;
                    let dmg = 150 * p.buffs.atk;
                    if (p.tlS2Timer > 0 && !p.target.isUntouchable) { // 真傷
                        p.target.trueDamage(dmg)
                        floatTexts.push(new FloatText(p.target.x, p.target.y - 40, `-${Math.round(dmg)}`, "white"));
                        if(p.target.hp <= 0) { p.target.hp = 1; p.target.takeDamage(9999, 35); }
                    } else if (p.tlS2Timer <= 0) {
                        p.target.takeDamage(dmg, 35);
                    }
                }
            }, 16);
            setGameTimeout(() => { clearInterval(sInt); p.isCasting = false; }, 150);
            return;
        }
	if (p.charIdx === 36) {
            if (p.lpCrutchOut) {
                floatTexts.push(new FloatText(p.x, p.y - 80, "需手持拐杖", "gray"));
                p.cd.s1 = 0; return; 
            }
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            
            p.isCasting = true;
            setGameTimeout(() => p.isCasting = false, 150);
            
            let projX = p.x; let projY = p.y;
            let traveled = 0; let speed = 25; let hit = false;
            
            p.lpCrutchOut = true; 
            p.lpCrutchPos = null; 
            
            // 安全開關：確保拐杖只會落地一次
            let isStopped = false;
            let stopCrutch = (finalX, finalY) => {
                if (isStopped) return;
                isStopped = true;
                p.lpCrutchPos = { x: finalX, y: finalY, radius: 0 }; 
                if (p.lpS3BuffTimer > 0) { p.lpAutoTpActive = true; p.lpAutoTpTimer = 1500; }
            };
            
            let flyInt = setGameInterval(() => {
                if (isStopped) {
                    try { clearGameInterval(flyInt); } catch(e){}
                    try { clearInterval(flyInt); } catch(e){}
                    return;
                }
                
                // 【穿透修改 1】：移除 hit 終止條件，只看飛行距離是否達到極限 500px
                if (traveled >= 500) {
                    stopCrutch(projX, projY);
                    return;
                }
                
                projX += Math.cos(aimAngle) * speed; 
                projY += Math.sin(aimAngle) * speed;
                traveled += speed;

                let mapRight = typeof width !== 'undefined' ? width : 2000;
                let mapBottom = typeof height !== 'undefined' ? height : 2000;
                let hitWall = false;

                // 邊界防護：確保絕對不會穿出場外
                if (projX <= 0) { projX = 0; hitWall = true; }
                else if (projX >= mapRight) { projX = mapRight; hitWall = true; }
                if (projY <= 0) { projY = 0; hitWall = true; }
                else if (projY >= mapBottom) { projY = mapBottom; hitWall = true; }

                particles.push(new Particle(projX, projY, "green", "normal", "🩼", 1.0, 1, 0, 0));
                
                if (hitWall) {
                    p.lpCrutchOut = false; 
                    p.lpCrutchPos = null;
                    p.cd.s1 = 3000;
                    isStopped = true
                    return;
                }
                
                // 【穿透修改 2】：命中敵人後不再呼叫 stopCrutch，讓拐杖貫穿過去
                if (!hit && Math.hypot(p.target.x - projX, p.target.y - projY) <= 30 + p.target.radius) {
                    hit = true; // 確保只會造成一次傷害
                    p.target.takeDamage(80 * p.buffs.atk, 36);
                    p.target.applyStatus('slow', 1000);
                    p.target.buffs.slow = Math.min(p.target.buffs.slow, 0.2); 
                    // 拔除原本在這裡的強制落地與座標綁定
                }
            }, 16);
            return;
        }
	if (p.charIdx === 35) {
            let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
            
            if (p.clovisFlying) {
                if (p.clovisEnergy < 10) return;
                p.clovisEnergy -= 10;
                p.isCasting = true; p.applyStatus('superArmor', 300);
                p.clovisS1FireRateBuff = 3000; // 射速上升50% 持續3秒
                let tx = p.x + Math.cos(aimAngle)*350, ty = p.y + Math.sin(aimAngle)*350;
                let startX = p.x, startY = p.y;
                
                let sInt = setGameInterval(() => { 
                    p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; 
                    if (dist(p, p.target) <= 60 + p.target.radius) {
                        p.target.applyStatus('slow', 1000); p.target.buffs.slow = Math.min(p.target.buffs.slow, 0.2); // 80% 緩速
                    }
                }, 16);
                setGameTimeout(() => {
                    clearInterval(sInt); p.isCasting = false;
                    // 隨機佈下 5 顆隱藏黑色地雷
                    for(let i=0; i<5; i++) {
                        let randRatio = Math.random(); 
                        p.clovisMines.push({ x: startX + (tx - startX)*randRatio, y: startY + (ty - startY)*randRatio, state: 'hidden', timer: 0 });
                    }
                }, 150);
            } else {
                if (p.clovisEnergy < 20) return;
                p.clovisEnergy -= 20;
                p.isCasting = true; p.applyStatus('superArmor', 300);
                p.addShield(200);
                let hitTarget = false;
                let tx = p.x + Math.cos(aimAngle)*300, ty = p.y + Math.sin(aimAngle)*300;
                
                let sInt = setGameInterval(() => { 
                    p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; 
                    if (!hitTarget && dist(p, p.target) <= 60 + p.target.radius) {
                        hitTarget = true;
                        p.target.takeDamage(200 * (p.clovisPassiveDamageBuff ? 1.3 : 1), 35);
                        p.target.x += Math.cos(aimAngle)*40; p.target.y += Math.sin(aimAngle)*40; // 小額擊退
                        p.clovisEnergy = Math.min(100, p.clovisEnergy + 30);
                        p.cd.s1 = 3000; // 冷卻時間減少至3秒
                    }
                }, 16);
                setGameTimeout(() => { clearInterval(sInt); p.isCasting = false; }, 150);
            }
            return;
        }


	if (p.charIdx === 34) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x); 
            let skillHit = false; 
            
            // 💡 修復重點：強化狀態改由大招判定
            if (p.qxUltTimer > 0) {
                // 強化狀態 (三發穿透、回血20)
                for (let i = -1; i <= 1; i++) {
                    projectiles.push(new Projectile(p.x, p.y, aimAngle + i*0.2, 16, "lightgreen", 90 * p.buffs.atk, p, "🔊", 1.5, 600, (e) => {
                        skillHit = true;
                        e.applyStatus('stunned', 1000);
                        p.heal(20);
                        if (p.qxUltLifesteal) p.heal(90 * p.buffs.atk * 0.5); 
                    }, 20, false, false, false, true)); // true 為穿透
                }
            } else {
                // 正常狀態 (單發不穿透)
                projectiles.push(new Projectile(p.x, p.y, aimAngle, 16, "lightgreen", 130 * p.buffs.atk, p, "🔊", 2.0, 600, (e) => {
                    skillHit = true;
                    e.applyStatus('stunned', 1000);
                    if (p.qxUltLifesteal) p.heal(130 * p.buffs.atk * 0.5);
                }));
            }
            
            // 未命中則增加 20 點能量
            setGameTimeout(() => {
                if (!skillHit) {
                    p.qxEnergy = Math.min(100, p.qxEnergy + 20);
                    floatTexts.push(new FloatText(p.x, p.y - 100, "+20 能量", "lime"));
                }
            }, 800);
            return;
        }

	if (p.charIdx === 33) {
            if (p.mimS1Phase === 1) {
                let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
                p.mimS1Bird = { x: p.x, y: p.y, angle: aimAngle, state: 'fly', timer: 2000 };
                p.mimS1Phase = 2;
                p.cd.s1 = 0; // 刷新給二段
            } else if (p.mimS1Phase === 2 && p.mimS1Bird) {
                // 傳送並回收
                p.x = p.mimS1Bird.x;
                p.y = p.mimS1Bird.y;
                p.mimS1Bird = null;
                p.mimS1Phase = 1;
                p.heal(150);
                p.cd.s1 = 8000;
                floatTexts.push(new FloatText(p.x, p.y - 80, "+150", "green"));
                for(let i=0; i<15; i++) particles.push(new Particle(p.x, p.y, "white", "normal", "🕊️", 1.0));
            }
            return;
        }

	if (p.charIdx === 32) {
	    playSkillSound(32,"s1")
                let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            
            // 發射巨大 🌊
            projectiles.push(new Projectile(p.x, p.y, aimAngle, 16, "blue", 200 * p.buffs.atk, p, "🌊", 2.0, 600, (e) => {
                // 命中產生漩渦
                p.shVortexes.push({ x: e.x, y: e.y, timer: 5000 });
                for(let i=0; i<20; i++) particles.push(new Particle(e.x, e.y, "blue", "normal", "🌀", 1.5));
            }, 40)); 
            return;
        }

	if (p.charIdx === 31) {
            p.yhS1Charging = true;
            p.applySlow(0.5); // 立刻緩速 50%
            p.buffs.slow = Math.min(p.buffs.slow, 0.5); // 強制生效
            floatTexts.push(new FloatText(p.x, p.y-80, "蓄力一擊...", "gray"));
            
            // 持續 2 秒，每 0.5 秒恢復 50 點血量
            let ticks = 0;
            let cInt = setGameInterval(() => {
                p.heal(50); ticks++;
                
                // 周圍吸收灰色線條特效
                for(let i=0; i<15; i++) {
                    let angle = Math.random() * Math.PI * 2;
                    let startX = p.x + Math.cos(angle) * 150;
                    let startY = p.y + Math.sin(angle) * 150;
                    particles.push(new Particle(startX, startY, "gray", "normal", "➖", 1.0, 1.0, 5, angle + Math.PI));
                }
                
                if (ticks >= 4) { // 2秒後
                    clearInterval(cInt); 
                    p.yhS1Charging = false;
                    p.buffs.slow = 1.0; // 速度恢復
                    p.yhS1EnhancedReady = true; // 獲得強化普攻
                    floatTexts.push(new FloatText(p.x, p.y-80, "強化普攻就緒", "white"));
                }
            }, 500); 
            return;
        }

	if (p.charIdx === 30) {
            if (p.chainS1Phase === 1) {
                // 一段：發射鉤索
                let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
                let linkDist = 250; // 使用 250px 確保手感不會太短
                let distToEnemy = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                let angleToEnemy = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                let angleDiff = Math.abs(angleToEnemy - aimAngle);
                if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;

                let hitX = p.x + Math.cos(aimAngle) * linkDist;
                let hitY = p.y + Math.sin(aimAngle) * linkDist;

                if (distToEnemy <= linkDist + p.target.radius && angleDiff < Math.PI/6) {
                    // 命中敵人
                    p.chainLinkTarget = p.target; p.chainLinkPos = null;
                    p.target.takeDamage(50, 30); p.target.applyStatus('disarmed', 1000);
                    hitX = p.target.x; hitY = p.target.y;
                } else {
                    // 未命中敵人，連結在牆壁/空地上
                    p.chainLinkTarget = null; p.chainLinkPos = { x: hitX, y: hitY };
                }
                
                // 鋪滿 100 個🔗
                for(let i=0; i<100; i++) {
                    let px = p.x + (hitX - p.x) * (i/100); let py = p.y + (hitY - p.y) * (i/100);
                    particles.push(new Particle(px, py, "white", "normal", "🔗", 0.8, 0.5));
                }

                p.chainLinkTimer = 5000; p.chainS1Phase = 2; p.cd.s1 = 0; // 刷新技能進入二段
            } else {
                // 二段：向連結物移動
                let targetX = p.chainLinkTarget ? p.chainLinkTarget.x : p.chainLinkPos.x;
                let targetY = p.chainLinkTarget ? p.chainLinkTarget.y : p.chainLinkPos.y;
                let maxSteps = 12;
                let stepX = (targetX - p.x) / maxSteps, stepY = (targetY - p.y) / maxSteps;
                let steps = 0;
                
                p.isCasting = true; p.isUntouchable = true; // 位移期間給予防護
                let sInt = setGameInterval(() => {
                    p.x += stepX; p.y += stepY; steps++;
                    if (steps >= maxSteps) {
                        clearInterval(sInt); p.isCasting = false; p.isUntouchable = false;
                        
                        // 接觸結算
                        if (p.chainLinkTarget && Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 80 + p.target.radius) {
                            p.target.takeDamage(100, 30); p.target.applyStatus('stunned', 500);
                            p.cd.s3 = Math.max(0, p.cd.s3 - 5000); // 大招減 CD
                        }
                        // 收回連結
                        p.chainLinkTarget = null; p.chainLinkPos = null;
                        p.chainLinkTimer = 3; p.chainS1Phase = 1; 
                        
                        // 🔴 修復無限一技能：把原本的 p.cd.s1 = 0 改成了進入 6000 毫秒 (6秒) 冷卻
                        p.cd.s1 = 6000; 
                    }
                }, 16);
            }
            return;
        }


        if (p.charIdx === 29) {
            let isMoving = Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1;
            p.isCasting = true;
            if (!isMoving) {
                p.yfNest = { x: p.x, y: p.y, timer: 15000 }; p.heal(150); p.isCasting = false;
            } else {
                let aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle;
                let tx = p.x + Math.cos(aimAngle)*200, ty = p.y + Math.sin(aimAngle)*200;
                let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16);
                setGameTimeout(() => { 
                    clearInterval(sInt); p.isCasting = false; p.yfNest = { x: p.x, y: p.y, timer: 15000 };
                    if (Math.hypot(p.target.x - p.x, p.target.y - p.y) <= 120 + p.target.radius) p.target.takeDamage(50, 29);
                }, 150);
            }
            return;
        }

         if (p.charIdx === 28) {
        let aimAngle = p.angle;
        if (p.wenAiming) {
            p.isCasting = true;
            p.heal(300);
            let startX = p.x, startY = p.y;
            let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250;
            let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16);
            setGameTimeout(() => { 
                clearInterval(sInt); p.isCasting = false;
                let vX = enemy.x - startX, vY = enemy.y - startY;
                let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                if (localX >= 0 && localX <= 250 && Math.abs(localY) <= 60) {
                    enemy.takeDamage(200, 28);
                    enemy.applyStatus('stunned', 2000);
                }
            }, 150);
        } else {
            p.wenBasicDash = true
            p.isCasting = false;
            let tx = p.x + Math.cos(aimAngle)*200, ty = p.y + Math.sin(aimAngle)*200;
            let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16);
            setGameTimeout(() => { clearInterval(sInt); p.isCasting = false; p.wenBasicDash = false}, 150);
            p.wenS1Buff = true;
            p.wenHealTimer = 2000;
        }
        return;
    }

        // Constance (27) S1 Logic
        if (p.charIdx === 27) {
            p.isCasting = true; p.applyStatus('superArmor', 1000);
            let phase = 1; let steps = 0;
            let rightAngle = p.angle + Math.PI/2;
            let leftAngle = p.angle - Math.PI/2;
            let hitP1 = false, hitP2 = false;
            
            let dashInt = setGameInterval(() => {
                if(phase === 1) {
                    p.x += Math.cos(rightAngle) * 20; p.y += Math.sin(rightAngle) * 20;
                    if(!hitP1 && dist(p, enemy) < 80) { enemy.takeDamage(100 * (p.consS3Active ? 1.2 : 1), 27); hitP1 = true; }
                    steps++;
                    if(steps >= 12) { phase = 2; steps = 0; }
                } else if(phase === 2) {
                    p.x += Math.cos(leftAngle) * 30; p.y += Math.sin(leftAngle) * 30;
                    if(!hitP2 && dist(p, enemy) < 80) { enemy.takeDamage(100 * (p.consS3Active ? 1.2 : 1), 27); hitP2 = true; }
                    steps++;
                    if(steps >= 18) {
                        clearInterval(dashInt);
                        p.isCasting = false;
                        p.consS1SpeedBuff = 3000;
                        floatTexts.push(new FloatText(p.x, p.y-80, "Speed Up!", "pink"));
                    }
                }
            }, 16);
            return;
        }

        if (p.charIdx === 26) { // Yushan S1
            let tx = enemy.x, ty = enemy.y;
            p.activeWarning = { type: 'circle', r: 120, x: tx, y: ty, color: 'rgba(0, 255, 0, 0.4)' };
            setGameTimeout(() => {
                p.activeWarning = null;
                let flowers = [];
                for(let i=0; i<80; i++) flowers.push({ a: Math.random() * Math.PI * 2, r: Math.random() * 120 });
                p.plantZones.push({ x: tx, y: ty, r: 120, timer: 5000, type: 's1', flowers: flowers });
                
                let currentR = 120 * (p.yushanEnhanced ? 1.4 : 1.0);
                if (dist(enemy, {x: tx, y: ty}) < currentR) {
                    enemy.applyStatus('bound', 2000);
                }
            }, 700);
            return;
        }

        if (p.charIdx === 25) { // Jingshan S1
            projectiles.push(new Projectile(p.x, p.y, p.angle, 12, "blue", 150 * p.buffs.atk, p, "📘", 2.0, 600, (e) => {
                p.addJsStack();
                e.applyStatus('stunned', 500);
                setGameTimeout(() => {
                    if (e.hp > 0) {
                        floatTexts.push(new FloatText(e.x, e.y, "📖", "white", 40));
                        e.takeDamage(120 * p.buffs.atk, 25);
                        e.applyStatus('stunned', 1000);
                        p.addJsStack();
                        for(let i=0; i<10; i++) particles.push(new Particle(e.x, e.y, "blue", "normal", "📖", 1.0));
                    }
                }, 500);
            }));
            return;
        }

        // Nicholas S1
        if (p.charIdx === 12) {
             let range = 400; if(Math.random()<0.5) range *= 1.5;
             projectiles.push(new Projectile(p.x, p.y, p.angle, 20, "gray", 300, p, "🤪", 1.5, range, (e)=> {e.applyStatus('frozen', 1500); e.buffs.slow=0; }));     
             return;
        }
        // JingCha S1
        if (p.charIdx === 13) {
             projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "red", 250 * p.buffs.atk, p, "🚀", 1.5, 600, (e)=>{ e.applyStatus('slow', 2000); e.buffs.slow=0.8; }));
             return;
        }
        if(p.charIdx === 22) {projectiles.push(new Projectile(p.x, p.y, p.angle, 30, "gray", 450, p, "➖", 1.35, null, (e)=>{e.applyStatus("stunned", 500); let tx = e.x; let ty = e.y; p.x = tx -10 ; p.y = ty - 10;}, 10, false, false, false, false));}
        if (p.charIdx === 21) {let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*150, ty = p.y + Math.sin(aimAngle)*150; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16); setGameTimeout(() => clearInterval(sInt), 150); p.applyStatus('superArmor', 1000); p.isTransparent = true; p.shine = true; p.divineEnh += 3; setGameTimeout(()=> {p.isTransparent = false; p.shine = false}, 1000)}
        if (p.charIdx === 9) { let aimAngle = p.angle; if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "🩶")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 100) { if(!p.target.activeMarks) p.target.activeMarks = []; p.target.activeMarks.push({time: Date.now(), triggered: false}); } }
        if(p.charIdx === 20) {if(p.holdBall == false){p.holdBall = true;setGameTimeout(()=> p.holdBall = false, 6000)}else{p.cd.s1 = 0; floatTexts.push(new FloatText(p.x, p.y-100, "你正在持球！", "white"));}}
        if(p.charIdx === 19) {if(p.soundAmount < 100){p.cd.s1 = 0;} else {p.soundAmount -= 100; projectiles.push(new Projectile(p.x, p.y, p.angle, 35, "blue", 0, p, "👁️", 1.2, null, (e)=> {e.stared = true; e.buffs.slow=0.7; let stwave = 0; let st = setGameInterval(()=> {e.buffs.slow = 0.7; e.takeDamage(150); stwave++; if(stwave > 4){clearInterval(st); e.stared = false}},1000);}, 1));}}
        
        if(p.charIdx === 23) {
            p.isCasting = true;
            p.uniS1 = true;
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*-150, ty = p.y + Math.sin(aimAngle)*-150; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16); setGameTimeout(() => clearInterval(sInt), 150);
            p.activeWarning = { type:'rect', l: 350, h: 220, color: 'blue' }; 
            setGameTimeout(()=>
            {
                p.isCasting = false;
                let vX = enemy.x - p.x; let vY = enemy.y - p.y;
                     let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                     let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                     if (localX >= 0 && localX <= 350 && Math.abs(localY) <= 220 + enemy.radius) {
                        enemy.takeDamage(380)
                        enemy.applyStatus("stunned",500)
                        p.uniState = 2
                     }
            p.uniS1 = false;
            p.activeWarning = null;
            },800)
        }
        
        else if(p.charIdx === 24){
            let skillMulti = p.zhenUltTimer > 0 ? 1.3 : 1.0; // 大招期間技能傷害提升 30%
            
            p.isUntouchable = true; // 瞬間無法選中
            setGameTimeout(() => p.isUntouchable = false, 500); // 持續 2 秒
            floatTexts.push(new FloatText(p.x, p.y - 80, "不獸控制", "red"));

            p.activeWarning = { type:'sector', r: 180, ap: Math.PI/1.2, color: 'rgba(255, 0, 0, 0.6)' }; 
            setGameTimeout(() => { 
                p.activeWarning = null; 
                if(dist(p, enemy) < 180) { 
                    let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); 
                    let diff = Math.abs(ang - p.angle); 
                    if(diff > Math.PI) diff = 2*Math.PI - diff; 
                    if(diff < Math.PI/2.4) {
                        p.target.takeDamage(100 * p.buffs.atk * skillMulti, 24);
                        // 大幅擊退
                        p.target.x += Math.cos(ang) * 150; 
                        p.target.y += Math.sin(ang) * 150;
                        shakeAmount = 20;
                    }
                }
            }, 100);
            return;
        }

        else if (p.charIdx === 10) { p.activeWarning = { type:'circle', r: 200, x: p.x, y: p.y, color: 'pink' }; setGameTimeout(()=>{ p.activeWarning = null; if(dist(p, p.target) < 200) { p.target.takeDamage(100, 10); p.heal(150); p.target.applyStatus('slow', 2000); p.target.buffs.slow = 0.8; } }, 100); }
        else if (p.charIdx === 11) { p.activeWarning = { type:'sector', r: 400, ap: Math.PI/3, color: 'orange' }; setGameTimeout(() => { if(dist(p, p.target) < 400) { let ang = Math.atan2(p.target.y-p.y, p.target.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/6) p.target.takeDamage(300, 11); } p.activeWarning = null; for(let i=1; i<=4; i++) { setTimeout(() => { p.marsFireZones.push({x: p.x + Math.cos(p.angle)*100*i, y: p.y + Math.sin(p.angle)*100*i, timer: 6000}); }, i*100); } }, 100); for(let k=0; k<20; k++) { let spread = (Math.random()-0.5) * (Math.PI/3); particles.push(new Particle(p.x, p.y, "orange", "normal", "🔥", 1.0, 15, p.angle+spread)); } }
        else if (p.charIdx === 5) { if (p.isJimingUlt) { if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) { let inputAngle = Math.atan2(joy.joyY, joy.joyX); let afc = Math.atan2(p.y - p.jimingUltZone.y, p.x - p.jimingUltZone.x); let diff = Math.abs(inputAngle - afc); if (diff > Math.PI) diff = 2*Math.PI - diff; if(Math.abs(diff - Math.PI/2) > 0.8) { floatTexts.push(new FloatText(p.x, p.y - 80, "無法移動", "red")); p.cd.s1 = 0; return; } let dir = (joy.joyX * Math.sin(afc) - joy.joyY * Math.cos(afc)) > 0 ? -1 : 1; let ca = afc; let si = setGameInterval(() => { ca += dir * 0.15; p.x = p.jimingUltZone.x + Math.cos(ca)*(p.jimingUltZone.r-20); p.y = p.jimingUltZone.y + Math.sin(ca)*(p.jimingUltZone.r-20); }, 16); setGameTimeout(() => clearInterval(si), 150); p.cd.s2 *= 0.03; } else { p.cd.s1 = 0; } } else { let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*200, ty = p.y + Math.sin(aimAngle)*200; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16); setGameTimeout(() => clearInterval(sInt), 150); p.addShield(100); p.triggerJimingDodge(); p.heal(150); p.addJimingStack(); } }
        else if(p.charIdx === 4) { let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.applyStatus('superArmor', 500); p.enhancedAtk = true; if(p.critStacks < 2) p.critStacks++; p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*160, ty = p.y + Math.sin(aimAngle)*160; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.25; p.y += (ty - p.y)*0.25; }, 16); setGameTimeout(() => clearInterval(sInt), 150); document.getElementById(`p${p.id}-btn-atk`).classList.add('special-active'); }
        else if(p.charIdx === 14) { let aimAngle = p.angle; if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "🍃")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 100); p.heal(3 * p.healBuff);p.applyStatus('superArmor', 250); shakeAmount = 0;setGameTimeout(() => { if(dist(p, enemy) < 175) {enemy.takeDamage(20 * p.buffs.atk, 1);} p.target.buffs.disarmed = 5000;p.activeWarning = null;}, 0);p.cd.s2 = 0; if (p.luckStacks < 6){p.luckStacks += 1;}p.heal(100); p.forestAtk = true;}
        else if(p.charIdx === 17) {if(dist(p, enemy) < 100){enemy.takeDamage(100)}; let aimAngle = p.angle; if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<5; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "💨")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 100)p.applyStatus('chill', 2000 ); p.chillTimer += 2000;shakeAmount = 15;p.addShield(200); setGameTimeout(() => { if(dist(p, enemy) < 105) {enemy.takeDamage(180, 1);p.addShield(80)} p.activeWarning = null;}, 200);}
        else if(p.charIdx === 0) { p.dash("hand", 200, 200, 200, 50, 'rgba(255,0,255,0.6)', "on");p.enhanceAtk(); }
        else if(p.charIdx === 2) { projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gold", 162, p, "✨", 2.0, 500, (t) => { if(t) { t.applyStatus('stunned', 630); t.applyStatus('slow', 3000); t.buffs.slow = 0.6; } }, 60, false, true)); }
        
        else if(p.charIdx === 3) {
             p.activeWarning = {type:'rect', l: 180, h: 90, color: 'red' }
             p.applyStatus("disarmed", 600);
             if(p.isRageEnh == false){
                setGameTimeout(()=> {projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "red", 300, p, "👊", 2, 250, (t) => { if(!p.isRageMode && p.rage < 3) p.rage++; if(t) {p.rageEnh += 1; t.applyStatus('stunned', 1000); t.applyStatus('slow', 3000); t.buffs.slow = 0.5; p.activeWarning = null;} })); }, 600)
             } else {
                if(p.target.hp * 0.2 >= 300){setGameTimeout(()=> {projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "red", p.target.hp * 0.2, p, "👊", 2, 250, (t) => { if(!p.isRageMode && p.rage < 3) p.rage++; if(t) {p.rageEnh += 1; t.applyStatus('stunned', 1000); t.applyStatus('slow', 3000); t.buffs.slow = 0.5; p.activeWarning = null;} })); }, 600)
                } else {
                 setGameTimeout(()=> {projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "red", 300, p, "👊", 2, 250, (t) => { if(!p.isRageMode && p.rage < 3) p.rage++; if(t) {p.rageEnh += 1; t.applyStatus('stunned', 1000); t.applyStatus('slow', 3000); t.buffs.slow = 0.5; p.activeWarning = null;} })); }, 600)
                }
             }
             }

        else if(p.charIdx === 6) { let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; p.addShield(100); let dashSteps = 0; let maxSteps = 20; p.applyStatus('superArmor', 500); p.isCasting = true; let si = setGameInterval(() => { p.x += Math.cos(aimAngle) * 12; p.y += Math.sin(aimAngle) * 12; dashSteps++; if(p.commanderMode) { p.soldiers.forEach(s => { s.x += Math.cos(aimAngle)*12; s.y += Math.sin(aimAngle)*12; }); if(dist(p, p.target) < 80) { p.target.x += Math.cos(aimAngle)*15; p.target.y += Math.sin(aimAngle)*15; } } if(dashSteps >= maxSteps) { clearInterval(si); p.isCasting = false; if(p.commanderMode) { p.superEnhancedAtk = true; shakeAmount = 10; floatTexts.push(new FloatText(p.x, p.y-80, "Ready!", "purple")); } } }, 16); }
        else if(p.charIdx === 7) { let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let steps = 0; let dashInt = setGameInterval(() => { p.x += Math.cos(aimAngle) * 20; p.y += Math.sin(aimAngle) * 20; steps++; if(steps > 8) clearInterval(dashInt); }, 16); p.enhancedAtk = true; p.funds = Math.max(0, p.funds - 10); }
        else if(p.charIdx === 8) { p.isUntouchable = false; p.applyStatus('superArmor', 3000); p.isTransparent = true; p.shiliS1Lock = true; let count = 0; let si = setGameInterval(() => { p.heal(25); p.activeWarning = { type:'circle', r: 50, x: p.x, y: p.y, color: 'rgba(139,0,0,0.5)' }; if(dist(p, p.target) < 50) { p.target.takeDamage(30, 8); p.cd.s2 = Math.max(0, p.cd.s2-250); p.cd.s3 = Math.max(0, p.cd.s3-250); } count++; if(count > 12) { clearInterval(si); p.activeWarning = null; p.isTransparent = false; p.shiliS1Lock = false; } }, 250); }
        else if(p.charIdx === 15) {let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; p.addShield(150); let dashSteps = 0; let maxSteps = 20; p.isCasting = true; let si = setGameInterval(() => { p.x += Math.cos(aimAngle) * 12; p.y += Math.sin(aimAngle) * 12; dashSteps++;if(dashSteps >= maxSteps) { clearInterval(si); p.isCasting = false; setGameTimeout(() => {if(dist(p, enemy) < 180){enemy.takeDamage(300, 1);} p.addShield(100);p.activeWarning = null;p.stoneEnAtk = true;},0) } }, 16);}
        else if(p.charIdx === 18) {floatTexts.push(new FloatText(p.x, p.y-100, "恢復補給！", "white"));if(p.ammo <= 3){p.ammo = 4; p.heal(200 +(p.ammo * 50));} else if(p.ammo == 4){p.heal(500)}}
        else if(p.charIdx === 1){
          if(p.taiS1Phase == 1){
            p.taiS1Active = true;
            p.taiS1Phase = 2;
            p.addShield(150);
            let b = 1;
            p.cd.s1 = 0;
            let kb = setGameInterval(()=> {b++; if(p.taiS1Active){p.buffs.slow = 0.000001;p.heal(20); if(dist(p, enemy) < 300){p.target.takeDamage(20* p.buffs.atk); p.flame += 2;}}}, 200)
            let eb = setGameInterval (()=> {if(b >= 15){b=1;p.taiS1Phase = 1; if(p.taiS1Active){p.buffs.slow = 1; p.status.disarmed = 0;p.cd.s1 = 9000; p.isCasting = false; p.taiS1Active = false; shakeAmount = 20; clearInterval(kb); p.target.applyStatus("stunned", 800); clearInterval(eb);}}},200)
          } else {
            p.taiS1Active = false;
            p.taiS1Phase = 1;
            shakeAmount = 25;
            p.cd.s1 = 9000;

            if( dist(p, p.target) < 300){
            p.target.applyStatus("stunned", 1200)
            p.flame += 10;
            p.buffs.slow = 1;
            let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x);
            p.target.takeDamage(100 * p.buffs.atk)
            enemy.x += Math.cos(ang) * 150; enemy.y += Math.sin(ang) * 150;
            }
          }
        }
        else if(p.charIdx === 16) {
        let wave = 0;
            p.applyStatus("disarmed",450)
             let wi = setGameInterval(() => {
                 wave++;
                 if(wave <= 2) {
                     // 2 waves
                     let aimAngle = p.angle; if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<10; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "💪")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 100);shakeAmount = 20;setGameTimeout(() => { if(dist(p, enemy) < 175) {if(p.fightStacks < 5){p.fightStacks += 0.25};enemy.takeDamage(120, 1); enemy.applyStatus("disarmed", 200 + 150 * p.fightStacks)};p.activeWarning = null;}, 0);
                 } 
                 else if(wave == 3){
                     // Explosion
                     p.screaming = false;
                     clearInterval(wi); p.activeWarning = null;
                     let aimAngle = p.angle; if(Math.abs(joy.joyX)>0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); let startX = p.x, startY = p.y; p.x += Math.cos(aimAngle)*200; p.y += Math.sin(aimAngle)*200; for(let i=0; i<10; i++) { particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "🩸")); } if(dist(p.target, {x:(startX+p.x)/2, y:(startY+p.y)/2}) < 100);shakeAmount = 20;setGameTimeout(() => { if(dist(p, enemy) < 175) {enemy.applyStatus("stunned", 320 + p.fightStacks * 100);enemy.takeDamage(200, 1); enemy.applyStatus("disarmed", 300 + 150 * p.fightStacks); if(p.fightStacks < 4.25){p.fightStacks += 1;}};p.activeWarning = null;}, 0);

                 }
             }, 150);
             return;

    }
}
