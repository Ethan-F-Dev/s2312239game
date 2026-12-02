    function gameLoop() {
        if(!gameRunning){return};
        const dt = 16.6; p1.update(dt); p2.update(dt);
        [p1, p2].forEach(p => {
             const t = p.id === 1 ? p1Touch : p2Touch;
             if(!p.isLock && !p.isDying) { p.x += t.joyX * p.speed * p.buffs.speed; p.y += t.joyY * p.speed * p.buffs.speed; }
             
             // Forced movements (Taunt / Suction)
             if (!p.isUntouchable) {
                 if(p.status.taunted > 0 && p.tauntTarget) { 
                     let ang = Math.atan2(p.tauntTarget.y - p.y, p.tauntTarget.x - p.x); 
                     p.x += Math.cos(ang) * p.speed * 0.5; p.y += Math.sin(ang) * p.speed * 0.5; 
                 }
                 if(p.target.charIdx === 1 && p.target.taiS1Active && dist(p, p.target) < 300) {
                     p.x += (p.target.x - p.x) * 0.1; p.y += (p.target.y - p.y) * 0.3; // Suction 0.3
                 }
                 if(p.target?.charIdx === 12 && p.target?.skills?.s2?.active){}
             }
             
             // Mars S3 Flight
            if(p.charIdx === 11 && p.isMarsFlying) {
                p.applyStatus("stunned", 500);
                let distToTarget = dist(p, {x: p.ultTargetX, y: p.ultTargetY});
                let step = 20 * timeScale;
            
                if(distToTarget > step) {
                    let ang = Math.atan2(p.ultTargetY - p.y, p.ultTargetX - p.x);
                    p.x += Math.cos(ang) * step; 
                    p.y += Math.sin(ang) * step; 
                    particles.push(new Particle(p.x, p.y, "red", "normal", "", 0.5)); 
                } else {
                    // --- 1. Snap to target position and unlock Mars IMMEDIATELY ---
                    p.x = p.ultTargetX; 
                    p.y = p.ultTargetY;
                    p.isMarsFlying = false; 
                    p.isCasting = false;        // Fixed: Unlocks movement & abilities
                    p.isUntouchable = false;
                    p.activeWarning = null;
            
                    // Visual effects & buff
                    shakeAmount = 40; 
                    for(let i = 0; i < 180; i++) particles.push(new Particle(p.x, p.y, "orange", "normal", "🔥", 3.0)); 
                    p.marsBuffTimer = 5000; 
            
                    // --- 2. Calculate Damage & Check Achievement ---
                    let dmg = 300 + (p.energyConsumed / 100) * 85;
                    
                    if(dist(p, p.target) < 250) { 
                        p.target.takeDamage(dmg, 11); 
                        p.target.applyStatus('stunned', 1000); 
            
                        // Trigger "天外來星" on full-energy kill
                        if (p.energyConsumed >= 1000 && p.target.hp <= 0) {
                            showAchievement("天外來星", "255, 69, 0", "#ffffff");
                        }
                    }
                }
            }
             if(p.charIdx === 10 && p.activeWarning && p.activeWarning.type === 'circle') { p.activeWarning.x = p.x; p.activeWarning.y = p.y; }
             
             p.x = Math.max(p.radius, Math.min(width - p.radius, p.x)); p.y = Math.max(p.radius, Math.min(height - p.radius, p.y));
        });
        projectiles.forEach(p => p.update()); projectiles = projectiles.filter(p => p.life > 0);
        particles.forEach(p => p.update()); particles = particles.filter(p => p.life > 0);
        floatTexts.forEach(t => t.update()); floatTexts = floatTexts.filter(t => t.life > 0);
        if(shakeAmount > 0) shakeAmount *= 0.85;
        draw(); updateButtonCD(p1, "p1"); updateButtonCD(p2, "p2");
        requestAnimationFrame(gameLoop);
    }
