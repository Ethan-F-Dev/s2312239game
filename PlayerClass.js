class Player {
    constructor(id, charIdx, x, y) {
        const d = CHAR_DATA[charIdx];
        this.roasted = false; this.roasting = false;
        this.id = id; this.charIdx = charIdx; this.hp = d.hp; this.maxHp = d.hp; this.shield = 0;
        this.x = x; this.y = y; this.radius = 30;
        this.color = d.color; this.speed = d.speed;
        this.angle = 0; this.target = null;
        this.cd = { s1:0, s2:0, s3:0, atk:0, recover:0, ex:0}; this.isCasting = false; this.isVisible = true; this.isUntouchable = false; this.isDying = false; this.activeWarning = null;
        this.buffs = { speed: 1.0, atk: 1.0, slow: 1.0 };
        this.status = { stunned: 0, glitter: 0, divineMark: 0, high: 0, disarmed: 0, chill: 0, superArmor: 0, intimidated: 0, taunted: 0, frozen: 0, bound: 0, losegrip: 0 };
        this.heartBroken = 0; this.rage = 0; this.isRageMode = false; this.rageTimer = 0; this.rageEnh = 0; this.isRageEnh = false; this.rageEnhTimer = 0; this.healTickTimer = 0; 
        this.enhancedAtk = false; this.stateTimer = 0; this.critStacks = 0; this.isChargingUlt = false; this.showShush = false; this.missBuffTimer = 0;
        this.comboCount = 0; this.comboTimer = 0; this.damageTakenAccumulator = 0;
        // Tai (1)
        this.flame = 0;
        this.taiS1Phase = 1;
        this.taiRegenTimer = 0;
        this.taiUltActive = false;
        this.taiS1Active = false; 
        // Saint (2)
        this.isSaintInvisible = false;
        // Swordman (4)
        this.ultLockedAngle = 0;
        // Jiming (5)
        this.jiminUltImmune = false;
        this.speedStacks = 0;
        this.speedStackTimer = 0;
        this.isJimingUlt = false;
        this.jimingUltTimer = 0;
        this.jimingTotalDmg = 0; 
        this.jimingUltZone = { active: false, x: 0, y: 0, r: 272, timer: 0 };
        this.struggleSpeedStacks = 0;
        this.isJimingDash = false;
        // Commander (6)
        this.commanderMode = false;
        this.soldiers = [];
        this.commDamageTaken = 0;
        this.lastHitTime = 0;
        this.commMoveLock = false;
        this.commLockDir = 0;
        this.superEnhancedAtk = false; 
        this.hasDealtS2Dmg = false;
        // Micah (7)
        this.funds = 0;
        this.fundsTimer = 0;
        this.isGrappling = false;
        this.micahEnhanced = false;
        this.micahHealTimer = 0;
        // Shili (8)
        this.wounds = 0;
        this.woundTimer = 0;
        this.damageTakenHistory = [];
        this.isTransparent = false;
        this.shiliS1Lock = false; 
        this.shiliLifelineCd = 0;
        this.shiliLifelineActive = false;
        this.shiliLifelineTimer = 0;
        this.shiliLifelineShown = false;
        // Boke (9)
        this.bokeClone = null;
        this.activeMarks = [];
        // Hanhan (10)
        this.capacity = 0;
        this.hanhanRegenTimer = 0;
        this.hasHitDash = false;
        // Mars (11)
        this.energy = 0;
        this.marsFireZones = [];
        this.isMarsFlying = false;
        this.energyConsumed = 0;
        this.ultTargetX=0;
        this.ultTargetY=0; 
        this.marsRing = { active: false, x: 0, y: 0, timer: 0, rocks: [] };
        this.marsBuffTimer = 0;
        this.marsS3State = 0; 
        this.marsS3Timer = 0;
        // Nicholas (12)
        this.chewing = false;
        this.chewingTimer = 0;
        this.stolenSkill = null;
        this.chewingState = '';
        this.screaming = false;
        // JingCha (13)
        this.assaultStacks = 0;
        this.assaultTimer = 0;
        this.cops = [];
        this.copShootTimer = 0;
        this.copRocketTimer = 0;
        // Carson (14)
        this.forestUlt = false;
        this.luckStacks = 0;
        this.forestAtk = false;
        this.forestMode = false;
        this.atkTri = false;
        this.healBuff = 1;
        // Stone (15)
        this.stoneS3 = 0;
        this.stoneAtkStore = 0;
        this.stoneUndying = true;
        this.stoneEnAtk = false;
        this.undyingStatus = false;
        this.stoneAddShd = true;
        // Tewy (16)
        this.fightStacks = 0;
        this.fightingState = false;
        //Alison (17)
        this.writeStatus = false;
        this.writeStacks = 0;
        this.knockStatus = false;
        this.chillTimer = 0;
        //H.S. (18)
        this.autoaim = false;
        this.ammo = 4;
        this.frozeAttack = false;
        this.hsUltPhase = 1;
        this.ultBuff = 0;
        //Leo (19)
        this.leoUlt = false;
        this.soundAmount = 0;
        this.leoEnAtk = 0;
        this.leoTimer = 0;
        this.stared = false;
        this.respectState = false;
        //Jlau (20)
        this.jlauPerformance = 2;
        this.holdBall = false;
        this.jLauBuff = 1;
        this.jLauUlt = false;
        //Divine (21)
        this.divineDash = false;
        this.divineS2 = 1;
        this.divineSpd = 0;
        this.divineAtk = 1;
        this.shine = false;
        this.divineEnh = 0;
        this.divineS3 = 1;
        // Somber (22)
        this.slashStart = false;
        this.endSlash = 1;
        // Universe (23)
        this.uniState = 0;
        this.sunClone = null;
        this.uniBurn = 0;
        this.uniAim = false
        // Zhen (24)
        this.blood = 0;
        this.zhenEnhTimer = 0;
        this.zhenS2SpeedTimer = 0;
        this.zhenUltTimer = 0;
        this.zhenAtkSpeedBuff = 1.0;
        // Jingshan (25)
        this.jsStacks = 0;
        this.jsS2SpeedTimer = 0;
        this.truthState = false;
        this.truthTimer = 0;
        this.truthTick = 0;
        this.truthStunTick = 0;
        // Yushan (26)
        this.plantZones = [];
        this.yushanEnhanced = false;
        this.yushanEnhTimer = 0;
        this.yushanInPlant = false;
        // Constance (27)
        this.consRegenActive = false;
        this.consS1SpeedBuff = 0;
        this.consTetherActive = false;
        this.consTetherTimer = 0;
        this.consTetherTick = 0;
        this.consS3Active = false;
        this.consS3Timer = 0;
        this.consS3TickDmg = 0;
        this.consS3TickHeal = 0;
        this.consS3TickPull = 0;
        // Wen Kang (28)
        this.wenAiming = false;
        this.wenS1Buff = false;
        this.wenS3Buff = false;
        this.wenHealTimer = 0;
        this.wenStationary = false;
        this.wenS3DashBuff = 0;
        this.wenBasicAim = false
        // Yifeng (29)
        this.yfNest = null;
        this.yfS2Resets = 0;
        this.yfPassiveCd = 0;
        this.yfPassiveReady = true;
        this.yfFlying = false;
        this.yfFlyTimer = 0;
        // Chain (30)
        this.chainLinkTarget = null;
        this.chainLinkPos = null;
        this.chainLinkTimer = 0;
        this.chainS1Phase = 1;
        this.chainUltTimer = 0;
        this.chainSpeedBuff = false;
        this.chainAtkBuff = false;
        // Yuhao (31)
        this.yhSmokes = [];
        this.yhInSmokeFlag = false;
        this.yhChargeSlowBuff = false;
        this.yhUltBuffActive = false;
        this.yhS1Charging = false;
        this.yhS2Charging = false;
        this.yhS1EnhancedReady = false;
        this.yhUltFlying = false;
        this.yhUltTimer = 0;
        this.yhUltEnAtkCount = 0;
        // Deep Sea (32)
        this.passiveWasActivated = false;
        this.shPassiveCd = 0;
        this.shPuddles = [];
        this.shInPassive = false;
        this.shPassiveTimer = 0;
        this.shPuddleBuffs = 0;
        this.shVortexes = [];
        this.shS3Zone = null;
        this.shS3BuffActive = false;
        // Mimic (33)
        this.mimPieces = 0;
        this.mimS1Bird = null;
        this.mimS1Phase = 1;
        this.mimS2TauntActive = false;
        this.mimMirror = null;
        this.mimIsPuppet = false;
        this.mimOriginalCharIdx = -1;
        this.mimPuppetDmgDealt = 0;
        this.mimPuppetTimer = 0;
        // Seven-Star (34)
        this.qxEnergy = 0;
        this.qxMarks = [];
        this.qxUltTimer = 0;
        this.qxUltLifesteal = false;
        this.qxUltHealTimer = 0;
        this.qxEnergyDrainTimer = 0;
        this.qxMarkS3CdTimer = 0;
        // Clovis (35)
        this.clovisEnergy = 0;
        this.clovisPassiveCd = 0;
        this.clovisPassiveDamageBuff = false;
        this.clovisFlying = false;
        this.clovisFlyTimer = 0;
        this.clovisS1FireRateBuff = 0;
        this.clovisMines = [];
        this.clovisS2Bombs = [];
        this.clovisAutoShootTimer = 0;
        // Lingpan (36)
        this.lpCrutchOut = false;
        this.lpCrutchPos = null;
        this.lpRetrieveBuff = false;
        this.lpRetrieveTimer = 0;
        this.lpS2Ticks = 0;
        this.lpS2TickTimer = 0;
        this.lpS3BuffTimer = 0;
        this.lpAutoTpTimer = 0;
        this.lpAutoTpActive = false;
        // Tolo (37)
        this.tlBalance = 0;
        this.tlS2Timer = 0;
        this.tlS2BuffApplied = false;
        this.tlS3Active = false;
        this.tlS3SpeedBuffApplied = false;
        this.tlS3Tick = 0;
        // Doctor (38)
        this.docStance = 0;
        this.docEnhancedAtk = false;
        this.docS1SpeedTimer = 0;
        this.docS3Active = false;
        this.docS3Timer = 0;
        this.docS3Tick = 0;
        // Master of Prime Energy (39)
        this.ynEnhancedAtk = 0;
        this.ynShieldTimer = 0;
        this.ynUltTimer = 0;
        // Sage (40)
        this.zzStationaryTimer = 0;
        this.zzPassiveStacks = 0;
        this.zzS1Phase = 1;
        this.zzS1ComboTimer = 0;
        this.zzS2Active = false;
        this.zzS2Timer = 0;
        this.zzS2EnhancedAtk = false;
        // Night Hunter (41)
        this.nhIsRanged = false;
        this.nhNightfallActive = false;
        this.nhS2SpdBuffTimer = 0;
        this.nhS2SpdApplied = false;
        this.nhS3AtkSpdTimer = 0;
        // Slime (42)
        this.slS2Phase = 1
        this.slState = 0;
        this.slLinkTarget = null;
        this.slLinkTimer = 0;
        this.slEnhancedAtk = false;
        this.slS2StickyBuff = 0;
        this.slS2NonStickyBuff = 0;
        this.slS3Timer = 0;
        // Blade Master (43)
        this.dxState = 0;
        this.dxEnhancedAtk = 0;
        this.dxS2PermDmg = 0;
        this.dxS2FanTimer = 0;
        this.dxS2FanTick = 0;
        this.dxS2FanAngle = 0;
        this.dxS3SingleTimer = 0;
        this.dxS3DualTimer = 0;
        // Waves (44)
        this.yProtection = 100;
        this.yRegenTimer = 0;
        this.yAim = false;
        this.ycanCombo = true;
        this.yCombo = 0;
        this.ySuper = false;
        // jerk (45) 
        this.jEnergy = 0;
        this.jS2 = false;
        this.jWeakened = false;
        this.jS2Alr = false;
        this.jcanCombo = true;
        // kill (46)
        this.ksState = 1;
        this.kaState = 1;
        this.kcanHeal = true;
        this.kcanCombo = true;
        this.bloodBlade = false;
        // Kiki (47)
        this.musicNotes = 0;
        this.musicCooldown = false;
        this.musicEnh = false;
        this.kikiUlt = false;
        this.kikiUltCount = 0;
        // Yin (48)
        this.yinLength = 2;
        this.yinCost = 1;
        this.yinFuel = 0;
        this.yinTimer = 0;
        this.yinCooldown = false;
        this.candleClone = null;
        // Rise (49)
        this.riseEnh = false;
        this.riseBuff = false;
        // Moon (50)
        this.moonPower = 0;
        this.moonPassive = false;
        // Mak (51)
        this.makCount = 0;
        this.makRandom = 0;
        this.timerClone = null;
        this.makHp = 0;
        this.makS2 = 1;
        this.makS2State = false;
        this.makTimer = 5000;
        this.makShowcase = false;
        this.makRa = 50;
        this.makS3State = false;
        // Axe (52)
        this.axeRage = 0;
        this.axeEnh = false;
        this.axeCanHit = true;
        this.axeS2 = false;
        this.axeS3 = false
        this.axeFly = false
        this.axeInt = 1;
        this.axeTimer = 10000;
        // Mango (53)
        this.mbPineapple = false
        this.mbMango = 0
        this.mbState = 1
        this.mbTimer = 0
        this.mbEnh = 0
        this.mbSuper = false
        // Nian (54)
        this.nianCrit = true
        this.nianCount = 0
        this.nianRefresh = true
        this.nianReS2 = true
        this.nianUlt = false
        this.nianBuff = 0;
        // Kin (55) 
        this.kinState = 6
        this.jianMeatTimer = 0;
        this.jianMeatDots = [];
        this.jianSquatTimer = 0;
        this.jianSquatCount = 0;
        this.jianIsSquatting = false;
        this.jianTauntReady = false;
        this.jianBuffTimer = 0;
        this.jianS3buff = 0

        // FIXED (bug #3): accumulator ticks that replace the seven per-frame
        // `setGameInterval(...)` leaks that used to be registered inside update().
        this._axeClampTick   = 0;
        this._nianTick       = 0;
        this._mangoTick      = 0;
        this._moonTick       = 0;
        this._riseTick       = 0;
        this._yinClampTick   = 0;
        this._kikiClampTick  = 0;

        // FIXED (bug #5): explicit declaration. The takeDamage() check
        //   `!this.isYnS3Execute` was reading `undefined` → always true, so
        //   the execute-prevention passive fired on *every* source. Behaviour
        //   is preserved (still false), but the flag now exists so S3 code can
        //   flip it to true if the design intent is "execute works inside S3".
        this.isYnS3Execute = false;
    }

    triggerClovisPassive() {
        if (this.charIdx !== 35 || this.clovisPassiveCd > 0) return;
        this.hp = Math.min(this.maxHp, this.hp + 500);
        this.status.stunned = 0; this.status.disarmed = 0; this.status.frozen = 0; this.status.bound = 0; this.status.taunted = 0;
        this.clovisEnergy = 100;
        this.clovisPassiveCd = 45000;
        this.clovisPassiveDamageBuff = true;
        this.cd.s3 = 0;
        floatTexts.push(new FloatText(this.x, this.y - 100, "清醒送院！", "lime"));
        castS3(this);
    }

    triggerLpRetrieve() {
        if (this.charIdx !== 36) return;
        this.lpCrutchOut = false;
        this.lpCrutchPos = null;

        if (!this.lpRetrieveBuff) {
            this.buffs.atk += 0.4;
            this.lpRetrieveBuff = true;
        }
        this.lpRetrieveTimer = 3000;

        this.cd.s1 = 500;
        this.heal(150);
        this.addShield(150);
        floatTexts.push(new FloatText(this.x, this.y - 100, "拾取拐杖!", "lime"));
    }

    get isLock() {
        if (this.charIdx === 4 && this.isChargingUlt) return true; 
        if (this.charIdx === 8 && this.shiliS1Lock) return false; 
        if (this.charIdx === 6 && this.isCasting) return false; 
        if (this.charIdx === 0 && this.isCasting) return true;
        if (this.charIdx === 19 && this.isCasting) return false; 
        if (this.charIdx === 1 && this.isCasting) return true; 
        if (this.charIdx === 18 && this.isCasting) return false;
        if (this.status.taunted > 0 || this.status.frozen > 0 || this.status.bound > 0) return true;
        if (this.charIdx === 11 && (this.isMarsFlying || this.marsS3State > 0)) return true; 
        if (this.charIdx === 10 && this.isCasting) return true; 
        if (this.charIdx === 12 && this.chewing) return false; 
        return this.isCasting || this.status.stunned > 0 || this.status.bound > 0 || this.isGrappling;
    }

    addJsStack() {
        if (this.charIdx !== 25) return;
        if (this.jsStacks < 50) this.jsStacks++;
        else this.heal(30);
    }

    update(dt) {
        if(this.isDying) return;
        this.buffs.speed = 1.0 * this.buffs.slow;

        // Kin (55) UL
        if(this.charIdx === 55){
            this.kinState = Math.floor(this.hp / 600)
            if (this.jianBuffTimer > 0) {
                this.jianBuffTimer -= dt * timeScale;
                this.buffs.speed *= 1.5;
            }

            if (this.target.jianTauntReady && this.target.status.taunted > 0) {
                if (dist(this, this.target) <= 200) {
                    this.target.jianTauntReady = false;
                    this.target.status.taunted = 0;
                    this.target.jianIsSquatting = true;
                    this.target.jianSquatCount = 5;
                    this.target.jianSquatTimer = 400;
                    this.target.applyStatus('stunned', 2000);
                    floatTexts.push(new FloatText(this.target.x, this.target.y-60, "🏋️ 強制深蹲!", "yellow"));
                }
            }

            for (let i = this.target.jianMeatDots.length - 1; i >= 0; i--) {
                let dot = this.target.jianMeatDots[i];
                dot.life -= dt * timeScale;
                if (dot.life <= 0) {
                    this.target.jianMeatDots.splice(i, 1);
                    continue;
                }
                if (dist(this, dot) < this.radius + 15) {
                    this.heal(dot.healAmt);
                    floatTexts.push(new FloatText(this.x, this.y-50, "+HP", "green"));
                    this.target.jianMeatDots.splice(i, 1);
                }
            }
        }

        if (this.jianIsSquatting) {
            this.jianSquatTimer -= dt * timeScale;
            if (this.jianSquatTimer <= 0) {
                if(this.target.jianS3){projectiles.push(new Projectile(this.x, this.y, this.angle, 0, "orange", 0, this, "🟤", 0.8, 200, (e) =>{
                    this.target.heal(75)
                }, 15, false, false, false, false));}
                this.takeDamage(80, 76);
                this.jianSquatCount--;
                if (this.jianSquatCount > 0) {
                    this.jianSquatTimer = 400;
                    this.y += (this.jianSquatCount % 2 === 0 ? 15 : -15);
                } else {
                    this.jianIsSquatting = false;
                }
            }
        }

        if (this.jianMeatTimer > 0) {this.jianMeatTimer -= dt * timeScale;
        }

        // FIXED (bug #3): was setGameInterval(..., 100) every frame.
        if (this.charIdx === 52) {
            this._axeClampTick += dt * timeScale;
            if (this._axeClampTick >= 100) {
                this._axeClampTick -= 100;
                if (this.axeRage > 6) this.axeRage = 6;
            }
        }

        // FIXED (bug #3): was setGameInterval(..., 100) every frame.
        if (this.charIdx === 54 && this.target) {
            this._nianTick += dt * timeScale;
            if (this._nianTick >= 100) {
                this._nianTick -= 100;
                this.nianCrit = (this.target.hp * 2 > this.target.maxHp);
            }
        }

        // FIXED (bug #3): was three setGameInterval(..., 500) per frame.
        // Preserves the (mango → atk buff → timer) firing order of the originals.
        if (this.charIdx === 53) {
            this._mangoTick += dt * timeScale;
            if (this._mangoTick >= 500) {
                this._mangoTick -= 500;
                if (this.mbMango >= 5) {
                    this.mbMango = 0;
                    this.mbPineapple = true;
                    this.mbTimer = 5000;
                }
                this.buffs.atk = this.mbPineapple ? 1.3 : 1.0;
                if (this.mbTimer <= 0) {
                    this.mbPineapple = false;
                }
            }
        }

        // FIXED (bug #3): was two setGameInterval(..., 500) per frame.
        if (this.charIdx === 50) {
            this._moonTick += dt * timeScale;
            if (this._moonTick >= 500) {
                this._moonTick -= 500;
                if (this.moonPower < 0) this.moonPower = 0;
                if (this.moonPower >= 101) this.moonPower = 100;
            }

            if (this.moonPower >= 50) {
                if (this.moonPassive == false) {
                    this.moonPassive = true;
                    this.speed *= 1.15;

                    let cdReduction = dt * timeScale * 0.3;
                    if (this.cd.atk > 0) this.cd.atk -= cdReduction;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "士氣大增！", "yellow"));
                }
            } else {
                if(this.moonPassive == true){
                    this.speed = this.speed / 1.15;
                    this.moonPassive = false;
                }
            }
        }

        // FIXED (bug #3): was setGameInterval(..., 500) every frame.
        if (this.charIdx === 49) {
            this._riseTick += dt * timeScale;
            if (this._riseTick >= 500) {
                this._riseTick -= 500;
                if (this.maxHp < this.hp) this.hp = this.maxHp;
            }
        }

        // FIXED (bug #3): was two setGameInterval(..., 500) per frame.
        if (this.charIdx === 48) {
            this._yinClampTick += dt * timeScale;
            if (this._yinClampTick >= 500) {
                this._yinClampTick -= 500;
                if (this.yinFuel < 0) this.yinFuel = 0;
                if (this.yinFuel >= 101) this.yinFuel = 100;
            }
        }

        // FIXED (bug #3): was two setGameInterval(..., 500) per frame.
        if (this.charIdx === 47) {
            this._kikiClampTick += dt * timeScale;
            if (this._kikiClampTick >= 500) {
                this._kikiClampTick -= 500;
                if (this.musicNotes < 0) this.musicNotes = 0;
                if (this.musicNotes >= 101) this.musicNotes = 100;
            }
        }

        // Blade Master (43) Update Logic
        if (this.charIdx === 43) {
            if (this.dxS3SingleTimer > 0) this.dxS3SingleTimer -= dt * timeScale;
            if (this.dxS3DualTimer > 0) this.dxS3DualTimer -= dt * timeScale;

            if (this.dxS2FanTimer > 0) {
                this.dxS2FanTimer -= dt * timeScale;
                this.applyStatus('superArmor', 100); 
                this.dxS2FanTick += dt * timeScale;

                this.activeWarning = { type: 'sector', r: 250, ap: Math.PI / 1.5, angle: this.dxS2FanAngle, color: 'rgba(255, 0, 0, 0.4)', x: this.x, y: this.y };

                if (this.dxS2FanTick >= 200) {
                    this.dxS2FanTick -= 200;
                    this.heal(15);
                    
                    let distToEnemy = Math.hypot(this.target.x - this.x, this.target.y - this.y);
                    let angleToEnemy = Math.atan2(this.target.y - this.y, this.target.x - this.x);
                    let angleDiff = Math.abs(angleToEnemy - this.dxS2FanAngle);
                    if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
                    
                    if (distToEnemy <= 250 + this.target.radius && angleDiff <= Math.PI / 3) {
                        this.target.takeDamage(20 * this.buffs.atk, 43);
                        particles.push(new Particle(this.target.x, this.target.y, "red", "normal", "🩸", 1.0));
                    }
                }

                if (this.dxS2FanTimer <= 0) {
                    this.activeWarning = null;
                    let distToEnemy = Math.hypot(this.target.x - this.x, this.target.y - this.y);
                    let angleToEnemy = Math.atan2(this.target.y - this.y, this.target.x - this.x);
                    let angleDiff = Math.abs(angleToEnemy - this.dxS2FanAngle);
                    if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
                    
                    if (distToEnemy <= 250 + this.target.radius && angleDiff <= Math.PI / 3) {
                        this.target.takeDamage(100 * this.buffs.atk, 43);
                    }
                    shakeAmount = 20;
                    for(let i=0; i<30; i++) particles.push(new Particle(this.x + Math.cos(this.dxS2FanAngle)*100, this.y + Math.sin(this.dxS2FanAngle)*100, "red", "normal", "💥", 2.0));
                }
            }

            let atkBuff = this.dxS2PermDmg; 
            let spdBuff = 0;
            let atkSpdBuff = 0;

            if (this.dxState === 1) { 
                atkBuff -= 0.30;
                spdBuff += 0.20;
                atkSpdBuff += 0.20;
            }
            if (this.dxS3SingleTimer > 0) { 
                atkBuff += 0.10;
                spdBuff += 0.15;
            }
            if (this.dxS3DualTimer > 0) { 
                spdBuff += 0.10;
            }

            if (this.dxAppliedAtkBuff === undefined) {
                this.dxAppliedAtkBuff = 0; this.dxAppliedSpdBuff = 0; this.dxAppliedAtkSpdBuff = 0;
            }
            this.buffs.atk -= this.dxAppliedAtkBuff;
            this.buffs.speed -= this.dxAppliedSpdBuff;
            
            this.buffs.atk += atkBuff;
            this.buffs.speed += spdBuff;
            
            this.dxAppliedAtkBuff = atkBuff;
            this.dxAppliedSpdBuff = spdBuff;
            this.dxAppliedAtkSpdBuff = atkSpdBuff; 
        }

        // Slime (42) Update Logic
        if (this.charIdx === 42) {
            if (this.slLinkTimer > 0) {
                this.slLinkTimer -= dt * timeScale;
                if (this.slLinkTimer <= 0) {
                    this.slLinkTarget = null;
                    this.slEnhancedAtk = false;
                }
            }
            if (this.slS2StickyBuff > 0) this.slS2StickyBuff -= dt * timeScale;
            if (this.slS2NonStickyBuff > 0) this.slS2NonStickyBuff -= dt * timeScale;

            if (this.slS3Timer > 0) {
                this.slS3Timer -= dt * timeScale;
                if (this.slS3Timer <= 0) {
                    this.heal(200);
                    floatTexts.push(new FloatText(this.x, this.y - 80, "+200", "green"));
                }
            }

            let atkBuff = 0; let spdBuff = 0; let atkSpdBuff = 0;

            if (this.slState === 1) { spdBuff += 0.20; atkBuff += 0.10; }
            if (this.slS2StickyBuff > 0) { atkBuff += 0.25; atkSpdBuff += 0.25; }
            if (this.slS2NonStickyBuff > 0) { atkBuff += 0.10; atkSpdBuff += 0.10; }
            if (this.slS3Timer > 0) { atkBuff += 0.35; atkSpdBuff += 0.35; spdBuff += 0.15; }

            if (this.slAppliedAtkBuff === undefined) {
                this.slAppliedAtkBuff = 0; this.slAppliedSpdBuff = 0; this.slAppliedAtkSpdBuff = 0;
            }
            this.buffs.atk -= this.slAppliedAtkBuff;
            this.buffs.speed -= this.slAppliedSpdBuff;
            
            this.buffs.atk += atkBuff;
            this.buffs.speed += spdBuff;
            
            this.slAppliedAtkBuff = atkBuff;
            this.slAppliedSpdBuff = spdBuff;
            this.slAppliedAtkSpdBuff = atkSpdBuff;
        }

        // Night Hunter (41) Update Logic
        if (this.charIdx === 41) {
            if (this.hp < this.maxHp * 0.5) {
                if (!this.nhNightfallActive) {
                    this.nhNightfallActive = true;
                    this.buffs.atk += 0.15;
                    this.speed *= 1.2;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "夜色降臨", "purple"));
                }
                this.alpha = 0.5;

                let cdReduction = dt * timeScale * 0.1;
                if (this.cd.s1 > 0) this.cd.s1 -= cdReduction;
                if (this.cd.s2 > 0) this.cd.s2 -= cdReduction;
                if (this.cd.s3 > 0) this.cd.s3 -= cdReduction;
                if (this.cd.atk > 0) this.cd.atk -= cdReduction;
            } else {
                if (this.nhNightfallActive) {
                    this.nhNightfallActive = false;
                    this.buffs.atk -= 0.2;
                    this.speed = this.speed / 1.2;
                }
                this.alpha = 1.0;
            }

            if (this.nhS2SpdBuffTimer > 0) {
                if (!this.nhS2SpdApplied) {
                    this.nhS2SpdApplied = true;
                    this.buffs.speed += 0.3;
                }
                this.nhS2SpdBuffTimer -= dt * timeScale;
                if (this.nhS2SpdBuffTimer <= 0 && this.nhS2SpdApplied) {
                    this.nhS2SpdApplied = false;
                    this.buffs.speed -= 0.3;
                }
            }

            if (this.nhS3AtkSpdTimer > 0) {
                this.nhS3AtkSpdTimer -= dt * timeScale;
            }
        }

        // Sage (40) Update Logic
        if (this.charIdx === 40) {
            const joy = this.id === 1 ? p1Touch : p2Touch;
            if (Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1 && !this.isCasting && !this.isLock) {
                this.zzStationaryTimer += dt * timeScale;
                if (this.zzStationaryTimer >= 1000) {
                    this.applyStatus('superArmor', 200);
                    if (Math.random() < 0.2) particles.push(new Particle(this.x + (Math.random()-0.5)*60, this.y + (Math.random()-0.5)*60, "#87CEFA", "normal", "✨", 1.5));

                    this.zzPassiveTick = (this.zzPassiveTick || 0) + dt * timeScale;
                    if (this.zzPassiveTick >= 1000) {
                        this.zzPassiveTick -= 1000;
                        this.heal(50);
                        this.addShield(20);
                        if (this.zzPassiveStacks < 10) {
                            this.zzPassiveStacks++;
                            floatTexts.push(new FloatText(this.x, this.y - 80, "+5% 能力", "cyan"));
                        }
                    }
                }
            } else {
                this.zzStationaryTimer = 0;
                this.zzPassiveTick = 0;
            }

            let passiveBuff = this.zzPassiveStacks * 0.05;
            if (this.zzAppliedBuff === undefined) this.zzAppliedBuff = 0;
            this.buffs.atk -= this.zzAppliedBuff;
            this.buffs.speed -= this.zzAppliedBuff;
            this.buffs.atk += passiveBuff;
            this.buffs.speed += passiveBuff;
            this.zzAppliedBuff = passiveBuff;

            if (this.zzS1Phase > 1) {
                this.zzS1ComboTimer -= dt * timeScale;
                if (this.zzS1ComboTimer <= 0) {
                    this.zzS1Phase = 1;
                    this.cd.s1 = 6000;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "落子逾時", "gray"));
                }
            }

            if (this.zzS2Timer > 0) {
                this.zzS2Timer -= dt * timeScale;
                this.zzS2Active = true;
                if (Math.random() < 0.5) particles.push(new Particle(this.x + (Math.random()-0.5)*50, this.y + (Math.random()-0.5)*50, "cyan", "normal", "", 2.0));
                if (this.zzS2Timer <= 0) this.zzS2Active = false;
            }
        }

        // Master of Prime Energy (39) Update Logic
        if (this.charIdx === 39) {
            if (this.ynShieldTimer > 0) {
                this.ynShieldTimer -= dt * timeScale;
                if (Math.random() < 0.2) particles.push(new Particle(this.x, this.y, "orange", "normal", "⭕", 1.5, 1, 15));
                if (this.ynShieldTimer <= 0) {
                    this.ynEnhancedAtk++;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "護盾消失:強化普攻+1", "orange"));
                }
            }

            if (this.ynUltTimer > 0) {
                this.ynUltTimer -= dt * timeScale;
            }

            if (this.target && this.target.ynFrightenTimer > 0) {
                this.target.ynFrightenTimer -= dt * timeScale;
                if (!this.target.ynFrightenApplied) {
                    this.target.buffs.atk -= 0.3;
                    this.target.buffs.speed -= 0.3;
                    this.target.ynFrightenApplied = true;
                }
            } else if (this.target && this.target.ynFrightenApplied) {
                this.target.buffs.atk += 0.1;
                this.target.buffs.speed += 0.1;
                this.target.ynFrightenApplied = false;
            }

            let s2AtkBuff = this.ynShieldTimer > 0 ? 0.2 : 0; 
            let s3AtkBuff = this.ynUltTimer > 0 ? 0.3 : 0;    
            let s3SpdBuff = this.ynUltTimer > 0 ? 0.2 : 0;    

            let totalAtkBuff = s2AtkBuff + s3AtkBuff;
            let totalSpdBuff = s3SpdBuff;

            if (this.ynAppliedAtkBuff === undefined) this.ynAppliedAtkBuff = 0;
            if (this.ynAppliedSpdBuff === undefined) this.ynAppliedSpdBuff = 0;

            this.buffs.atk -= this.ynAppliedAtkBuff;
            this.buffs.speed -= this.ynAppliedSpdBuff;
            this.buffs.atk += totalAtkBuff;
            this.buffs.speed += totalSpdBuff;
            this.ynAppliedAtkBuff = totalAtkBuff;
            this.ynAppliedSpdBuff = totalSpdBuff;
        }

        // Doctor (38) Update Logic
        if (this.charIdx === 38) {
            this.color = this.docStance === 0 ? "#1E3A8A" : "#2E8B57";
            
            if (this.docS1SpeedTimer > 0) {
                this.docS1SpeedTimer -= dt * timeScale;
                this.buffs.speed += 0.6; 
            }

            if (this.docS3Active) {
                this.applyStatus('superArmor', 100); 
                this.isCasting = true;               
                
                this.docS3Timer -= dt * timeScale;
                this.docS3Tick += dt * timeScale;
                
                if (this.docS3EmojiSpawnTimer === undefined) this.docS3EmojiSpawnTimer = 0;
                if (this.docS3Spawned === undefined) this.docS3Spawned = 0;

                const joy = this.id === 1 ? p1Touch : p2Touch;
                if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) {
                    this.angle = Math.atan2(joy.joyY, joy.joyX);
                }

                this.activeWarning = { 
                    type: 'sector', r: 250, ap: Math.PI/2, 
                    color: this.docStance === 0 ? 'rgba(30, 58, 138, 0.4)' : 'rgba(46, 139, 87, 0.4)' 
                };

                this.docS3EmojiSpawnTimer += dt * timeScale;
                if (this.docS3EmojiSpawnTimer >= 60 && this.docS3Spawned < 50) {
                    this.docS3EmojiSpawnTimer -= 60;
                    this.docS3Spawned++;
                    let spread = (Math.random() - 0.5) * (Math.PI / 2);
                    let pAngle = this.angle + spread;
                    particles.push(new Particle(this.x, this.y, this.docStance === 0 ? "#1E3A8A" : "#2E8B57", "normal", "☝️", 1.0, 1.2, 8, pAngle));
                }

                if (this.docS3Tick >= 100) {
                    this.docS3Tick -= 100;
                    
                    let inRange = false;
                    let distToEnemy = Math.hypot(this.target.x - this.x, this.target.y - this.y);
                    if (distToEnemy <= 250 + this.target.radius) {
                        let diff = Math.abs(Math.atan2(this.target.y - this.y, this.target.x - this.x) - this.angle);
                        if (diff > Math.PI) diff = 2 * Math.PI - diff;
                        if (diff < Math.PI / 4) inRange = true;
                    }
                    
                    if (this.docStance === 0) {
                        if (inRange) {
                            this.target.takeDamage(55 * this.buffs.atk, 38);
                            this.target.applyStatus('slow', 1000); 
                            this.target.buffs.slow = Math.min(this.target.buffs.slow, 0.8);
                        }
                    } else {
                        if (inRange) {
                            this.target.takeDamage(35 * this.buffs.atk, 38);
                        }
                        this.heal(30);
                    }
                }

                if (this.docS3Timer <= 0) {
                    this.docS3Active = false;
                    this.isCasting = false;
                    this.activeWarning = null;
                    this.docEnhancedAtk = true; 
                    floatTexts.push(new FloatText(this.x, this.y - 80, "點穴結束，獲強化普攻", "white"));
                }
            }
        }

        // Tolo (37) Update Logic
        if (this.charIdx === 37) {
            if (this.tlS2Timer > 0) {
                this.tlS2Timer -= dt * timeScale;
                if (this.tlS2Timer <= 0 && this.tlS2BuffApplied) {
                    this.buffs.speed -= 0.5;
                    this.buffs.atk -= 0.6;
                    this.tlS2BuffApplied = false;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "強化結束", "gray"));
                }
            }

            if (this.tlS3Active) {
                this.tlBalance -= 10 * (dt / 800);
                
                if (this.tlBalance <= 0) {
                    this.tlBalance = 0;
                    this.tlS3Active = false;
                    if (this.tlS3SpeedBuffApplied) {
                        this.buffs.speed -= 0.3;
                        this.tlS3SpeedBuffApplied = false;
                    }
                    floatTexts.push(new FloatText(this.x, this.y - 80, "平衡耗盡，旋轉結束", "gray"));
                } else {
                    this.tlS3Tick += dt * timeScale;
                    if (this.tlS3Tick >= 300) {
                        this.tlS3Tick -= 300;
                        if (dist(this, this.target) <= 100 + this.target.radius) {
                            let dmg = 30 * this.buffs.atk;
                            if (this.tlS2Timer > 0 && !this.target.isUntouchable) {
                                this.target.hp -= dmg;
                                floatTexts.push(new FloatText(this.target.x, this.target.y - 40, `-${Math.round(dmg)}`, "white"));
                                if (this.target.hp <= 0) { this.target.hp = 1; this.target.takeDamage(9999, 37); }
                            } else if (this.tlS2Timer <= 0) {
                                this.target.takeDamage(dmg, 37);
                            }
                        }
                    }
                    particles.push(new Particle(this.x + (Math.random()-0.5)*150, this.y + (Math.random()-0.5)*150, "gray", "normal", "🌪️", 0.5));
                }
            } else {
                this.tlBalance = Math.min(100, this.tlBalance + 8 * (dt / 1000));
            }
        }

        // Lingpan (36) Update Logic
        if (this.charIdx === 36) {
            if (this.lpCrutchOut) {
                this.buffs.speed += 0.5; 
                if (this.lpCrutchPos) {
                    let d = Math.hypot(this.x - this.lpCrutchPos.x, this.y - this.lpCrutchPos.y);
                    if (d <= 60) {
                        this.triggerLpRetrieve();
                    }
                }
            }

            if (this.lpRetrieveTimer > 0) {
                this.lpRetrieveTimer -= dt * timeScale;
                if (this.lpRetrieveTimer <= 0) {
                    this.buffs.atk -= 0.4;
                    this.lpRetrieveBuff = false;
                }
            }

            if (this.lpS2Ticks > 0) {
                this.lpS2TickTimer -= dt * timeScale;
                if (this.lpS2TickTimer <= 0) {
                    this.lpS2TickTimer = 500;
                    this.lpS2Ticks--;
                    
                    let aimAngle = Math.atan2(this.target.y - this.y, this.target.x - this.x);
                    projectiles.push(new Projectile(this.x, this.y, aimAngle, 20, "green", 70 * this.buffs.atk, this, "❓", 1.5, 800, (e) => {
                        let tempSA = 0;
                        if (e.status && e.status.superArmor > 0) { 
                            tempSA = e.status.superArmor; 
                            e.status.superArmor = 0;
                        }
                        
                        e.applyStatus('stunned', 250);
                        
                        if (tempSA > 0) { 
                            e.status.superArmor = tempSA;
                        }
                    }));
                }
            }

            if (this.lpS3BuffTimer > 0) {
                this.lpS3BuffTimer -= dt * timeScale;
                if (this.lpS3BuffTimer <= 0) floatTexts.push(new FloatText(this.x, this.y - 80, "靈敏度結束", "gray"));
            }

            if (this.lpAutoTpActive) {
                this.lpAutoTpTimer -= dt * timeScale;
                if (this.lpAutoTpTimer <= 0) {
                    this.lpAutoTpActive = false;
                    
                    if (this.lpCrutchOut && this.lpCrutchPos) {
                        this.x = this.lpCrutchPos.x;
                        this.y = this.lpCrutchPos.y;
                        this.triggerLpRetrieve();
                        for(let i=0; i<15; i++) particles.push(new Particle(this.x, this.y, "lime", "normal", "💨", 1.5));
                    }
                }
            }
        }

        // Clovis (35) Update Logic
        if (this.charIdx === 35) {
            if (this.clovisEnergy < 100 && !this.clovisFlying) {
                this.clovisEnergy = Math.min(100, this.clovisEnergy + 5 * (dt / 1000));
            }
            if (this.clovisPassiveCd > 0) this.clovisPassiveCd -= dt * timeScale;
            if (this.clovisS1FireRateBuff > 0) this.clovisS1FireRateBuff -= dt * timeScale;

            if (this.clovisFlying) {
                this.clovisFlyTimer += dt * timeScale;
                this.clovisEnergy -= 10 * (dt / 1000);
                this.buffs.speed += 2.5;

                this.clovisAutoShootTimer += dt * timeScale;
                let shootInterval = this.clovisS1FireRateBuff > 0 ? 66 : 100;
                if (this.clovisAutoShootTimer >= shootInterval) {
                    this.clovisAutoShootTimer -= shootInterval;
                    const joy = this.id === 1 ? p1Touch : p2Touch;
                    let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : this.angle;
                    for(let i = -2; i <= 2; i++) {
                        let ang = aimAngle + i * 0.15;
                        let dmg = 1 * (this.clovisPassiveDamageBuff ? 1.3 : 1.0);
                        projectiles.push(new Projectile(this.x, this.y, ang, 25, "lime", dmg, this, "🟢", 0.25));
                    }
                }

                if (this.clovisEnergy <= 0) {
                    this.clovisFlying = false;
                    this.clovisPassiveDamageBuff = false;
                    
                    let extraTime = Math.max(0, (this.clovisFlyTimer / 1000) - 10);
                    let bonus = Math.floor(extraTime) * 50;
                    let explosionDmg = 500 + bonus;
                    this.addShield(bonus);
                    
                    this.activeWarning = { type: 'circle', r: 200, color: 'rgba(100,100,100,0.5)', x: this.x, y: this.y };
                    setGameTimeout(() => {
                        this.activeWarning = null;
                        if (dist(this, this.target) <= 200 + this.target.radius) {
                            this.target.takeDamage(explosionDmg, 35);
                        }
                        for(let i=0; i<40; i++) particles.push(new Particle(this.x, this.y, "gray", "normal", "💥", 2.0));
                    }, 100);
                }
            }

            this.clovisMines.forEach(m => {
                if (m.state === 'hidden') {
                    if (dist(this.target, m) <= 50) { m.state = 'warning'; m.timer = 1000; }
                } else if (m.state === 'warning') {
                    m.timer -= dt * timeScale;
                    if (m.timer <= 0) {
                        m.state = 'explode';
                        if (dist(this.target, m) <= 100) {
                            this.target.takeDamage(200 * (this.clovisPassiveDamageBuff ? 1.3 : 1), 35);
                            this.target.applyStatus('stunned', 2000);
                            this.clovisEnergy = Math.min(100, this.clovisEnergy + 30);
                        }
                        this.clovisMines.forEach(other => {
                            if (other !== m && other.state === 'hidden' && dist(m, other) <= 100) {
                                other.state = 'warning'; other.timer = 100;
                            }
                        });
                        for(let i=0; i<15; i++) particles.push(new Particle(m.x, m.y, "red", "normal", "💥", 1.5));
                    }
                }
            });
            this.clovisMines = this.clovisMines.filter(m => m.state !== 'explode');

            this.clovisS2Bombs.forEach(b => {
                b.timer -= dt * timeScale;
                if (b.timer <= 0 && !b.fired) {
                    b.fired = true;
                    let ang = Math.atan2(this.target.y - b.y, this.target.x - b.x);
                    projectiles.push(new Projectile(b.x, b.y, ang, 28, "gray", 75 * (this.clovisPassiveDamageBuff ? 1.3 : 1), this, "💣", 1.2));
                }
            });
            this.clovisS2Bombs = this.clovisS2Bombs.filter(b => !b.fired);
        }

        // Seven-Star (34) Update Logic
        if (this.charIdx === 34) {
            if (this.target.hp < 1500 && this.target.hp > 0) {
                this.qxEnergyDrainTimer = (this.qxEnergyDrainTimer || 0) + dt * timeScale;
                if (this.qxEnergyDrainTimer >= 2000) {
                    this.qxEnergyDrainTimer -= 2000;
                    this.qxEnergy = Math.max(0, this.qxEnergy - 10);
                }
            } else {
                this.qxEnergyDrainTimer = 0;
            }

            let enemyNearMark = false;
            this.qxMarks.forEach(m => {
                if (dist(this.target, m) <= 100) enemyNearMark = true;
            });
            if (enemyNearMark) {
                this.qxMarkS3CdTimer = (this.qxMarkS3CdTimer || 0) + dt * timeScale;
                if (this.qxMarkS3CdTimer >= 1000) {
                    this.qxMarkS3CdTimer -= 1000;
                    this.cd.s3 = Math.max(0, this.cd.s3 - 1000);
                }
            } else {
                this.qxMarkS3CdTimer = 0;
            }

            let energyBuff = this.qxEnergy >= 100 ? 0.15 : 0;
            let markBuff = this.qxMarks.length * 0.05;
            let s3Buff = this.qxUltTimer > 0 ? 0.05 : 0;
            let targetBuff = energyBuff + markBuff + s3Buff;

            if (this.qxAppliedBuff === undefined) this.qxAppliedBuff = 0;

            this.buffs.speed -= this.qxAppliedBuff;
            this.buffs.atk -= this.qxAppliedBuff;
            
            this.buffs.speed += targetBuff;
            this.buffs.atk += targetBuff;
            
            this.qxAppliedBuff = targetBuff; 

            if (this.qxUltTimer > 0) {
                this.qxUltTimer -= dt * timeScale;
                
                this.qxUltHealTimer = (this.qxUltHealTimer || 0) + dt * timeScale;
                if (this.qxUltHealTimer >= 1000) {
                    this.qxUltHealTimer -= 1000;
                    this.heal(50);
                }
                
                if (this.qxUltTimer <= 0) {
                    this.qxUltLifesteal = false;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "完全之體結束", "gray"));
                }
            }
        }

        // Mimic (33) Update Logic
        if (this.charIdx === 33 || this.mimOriginalCharIdx === 33) {
            if (this.mimS1Bird) {
                let b = this.mimS1Bird;
                if (b.state === 'fly') {
                    b.x += Math.cos(b.angle) * 10 * timeScale;
                    b.y += Math.sin(b.angle) * 10 * timeScale;
                    b.timer -= dt * timeScale;
                    if (b.timer <= 0) { b.state = 'stay'; b.timer = 1500; }
                } else if (b.state === 'stay') {
                    b.timer -= dt * timeScale;
                    if (b.timer <= 0) {
                        this.mimS1Bird = null;
                        this.mimS1Phase = 1;
                        this.heal(500);
                        floatTexts.push(new FloatText(this.x, this.y - 80, "+300", "green"));
                    }
                }
            }

            if (this.target.status.taunted <= 0 && this.mimS2TauntActive) {
                this.mimS2TauntActive = false;
            }

            if (this.mimIsPuppet) {
                this.mimPuppetTimer -= dt * timeScale;
                if (this.mimPuppetTimer <= 0) {
                    this.endMimicPuppet();
                }
            }
        }

        // Deep Sea (32) Update Logic
        if (this.charIdx === 32) {
            if (this.shPassiveCd > 0 && !this.shInPassive) this.shPassiveCd -= dt * timeScale;
            
            if (this.shInPassive) {
                this.shPassiveTimer -= dt * timeScale;
                
                for (let i = this.shPuddles.length - 1; i >= 0; i--) {
                    let p = this.shPuddles[i];
                    if (dist(this, p) < p.r + this.radius) {
                        this.shPuddles.splice(i, 1);
                        this.buffs.speed += 0.3;
                        this.shPuddleBuffs++;
                        floatTexts.push(new FloatText(this.x, this.y - 80, "速度提升！", "cyan"));
                        for(let j=0; j<10; j++) particles.push(new Particle(this.x, this.y, "cyan", "normal", "💦", 1.0));
                    }
                }
                
                if (this.shPuddles.length === 0) {
                    this.shInPassive = false;
                    this.hp = this.maxHp;
                    this.isTransparent = false;
                    this.buffs.speed -= (0.5 + this.shPuddleBuffs * 0.3);
                    this.shPuddleBuffs = 0;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "滿血復活！", "green"));
                    for(let i=0; i<30; i++) particles.push(new Particle(this.x, this.y, "blue", "normal", "🌊", 2.0));
                }
                else if (this.shPassiveTimer <= 0) {
                    this.hp = 1;
                    this.shInPassive = false;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "水分枯竭暴斃！", "red"));
                }
            }

            this.shVortexes.forEach(v => {
                v.timer -= dt * timeScale;
                if (!this.target.isUntouchable && dist(this.target, v) < 250) {
                    let ang = Math.atan2(v.y - this.target.y, v.x - this.target.x);
                    this.target.x += Math.cos(ang) * 1.5 * timeScale;
                    this.target.y += Math.sin(ang) * 1.5 * timeScale;
                }
            });
            this.shVortexes = this.shVortexes.filter(v => v.timer > 0);

            if (this.shS3Zone) {
                let z = this.shS3Zone;
                z.timer -= dt * timeScale;
                
                let inRect = (ent) => {
                    let vX = ent.x - z.x; let vY = ent.y - z.y;
                    let localX = vX * Math.cos(-z.angle) - vY * Math.sin(-z.angle);
                    let localY = vX * Math.sin(-z.angle) + vY * Math.cos(-z.angle);
                    return (localX >= 0 && localX <= z.length && Math.abs(localY) <= z.width/2 + ent.radius);
                };

                if (z.phase === 1) { 
                    z.tickTimer += dt * timeScale;
                    if (z.tickTimer >= 250) {
                        z.tickTimer -= 250;
                        if (inRect(this.target)) {
                            this.target.takeDamage(100, 32);
                            if (this.target.hp <= 0 && !this.passiveWasActivated) {
                                showAchievement("深海吞噬！", "0, 105, 180", "#e0f7fa");
                            }
                            this.target.x += Math.cos(z.angle) * 40;
                            this.target.y += Math.sin(z.angle) * 40;
                        }
                    }
                    if (z.timer <= 0) {
                        z.phase = 2; z.timer = 5000; z.tickTimer = 0;
                    }
                } else if (z.phase === 2) { 
                    z.tickTimer += dt * timeScale;
                    if (z.tickTimer >= 500) {
                        z.tickTimer -= 500;
                        if (inRect(this)) this.heal(100);
                    }
                    
                    if (inRect(this)) {
                        if (!this.shS3BuffActive) {
                            this.buffs.speed += 0.2; this.buffs.atk += 0.1;
                            this.shS3BuffActive = true;
                        }
                    } else if (this.shS3BuffActive) {
                        this.buffs.speed -= 0.2; this.buffs.atk -= 0.1;
                        this.shS3BuffActive = false;
                    }

                    if (z.timer <= 0) {
                        this.shS3Zone = null;
                        if (this.shS3BuffActive) {
                            this.buffs.speed -= 0.2; this.buffs.atk -= 0.1; this.shS3BuffActive = false;
                        }
                    }
                }
            }
        }

        if (this.charIdx === 31) {
            if (this.yhChargeSlowBuff) {
                this.buffs.slow = 0.5;
            }
            
            let insideSmoke = false;
            let enemyInsideSmoke = false;
            this.yhSmokes.forEach(s => {
                s.timer -= dt * timeScale;
                if (dist(this, s) <= 50) insideSmoke = true;
                if (dist(this.target, s) <= 50) enemyInsideSmoke = true;
            });
            this.yhSmokes = this.yhSmokes.filter(s => s.timer > 0);

            if (insideSmoke) {
                if (!this.yhInSmokeFlag) {
                    this.buffs.atk += 0.2;
                    this.yhInSmokeFlag = true;
                }
                this.isTransparent = true;
                this.applyStatus('superArmor', 100);
            } else {
                if (this.yhInSmokeFlag) {
                    this.buffs.atk -= 0.2;
                    this.yhInSmokeFlag = false;
                }
                if (!this.yhUltFlying) this.isTransparent = false;
            }

            if (enemyInsideSmoke) {
                this.target.applyStatus('disarmed', 200);
            }

            if (this.yhUltTimer > 0) {
                if (!this.yhUltBuffActive) {
                    this.buffs.speed += 0.2;
                    this.buffs.atk += 0.2;
                    this.yhUltBuffActive = true;
                }
                this.yhUltTimer -= dt * timeScale;
                if (this.yhUltTimer <= 0) {
                    this.cd.s1 = 0;
                    this.cd.s2 = 0;
                    this.buffs.speed -= 0.2;
                    this.buffs.atk -= 0.2;
                    this.yhUltBuffActive = false;
                    this.yhUltEnAtkCount = 0;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "強化結束，技能已刷新", "cyan"));
                }
            }
        }

        // Chain (30) Passive & Buffs
        if (this.charIdx === 30) {
            let hasLink = this.chainLinkTarget || this.chainLinkPos;
            if (hasLink) {
                this.chainLinkTimer -= dt * timeScale;
                if (this.chainLinkTimer <= 0) {
                    this.chainLinkTarget = null; 
                    this.chainLinkPos = null;
                    this.chainS1Phase = 1;
                    this.cd.s1 = 6000;
                }
            }

            if (hasLink && !this.chainSpeedBuff) {
                this.buffs.speed += 0.2; this.chainSpeedBuff = true;
            } else if (!hasLink && this.chainSpeedBuff) {
                this.buffs.speed -= 0.2; this.chainSpeedBuff = false;
            }

            if (this.chainUltTimer > 0) {
                this.chainUltTimer -= dt * timeScale;
                if (!this.chainAtkBuff) { this.buffs.atk += 0.2; this.chainAtkBuff = true; }
                if (Math.random() < 0.2) particles.push(new Particle(this.x + (Math.random()-0.5)*60, this.y + (Math.random()-0.5)*60, "white", "normal", "🔗", 1.2));
            } else if (this.chainAtkBuff) {
                this.buffs.atk -= 0.2; this.chainAtkBuff = false;
            }
        }

        // Yifeng (29) Passive & Buffs
        if (this.charIdx === 29) {
            if (!this.yfPassiveReady) {
                this.yfPassiveCd -= dt * timeScale;
                if (this.yfPassiveCd <= 0) {
                    this.yfPassiveReady = true;
                    floatTexts.push(new FloatText(this.x, this.y - 80, "保命被動就緒", "white"));
                }
            }
            if (this.yfNest) {
                this.yfNest.timer -= dt * timeScale;
                
                let inNestRange = Math.hypot(this.yfNest.x - this.x, this.yfNest.y - this.y) <= 250;
                
                if (inNestRange) {
                    this.heal(10 * (dt / 1000));
                    
                    if (!this.yfHasNestBuff) {
                        this.buffs.atk += 0.1; 
                        this.yfHasNestBuff = true;
                    }
                } else {
                    if (this.yfHasNestBuff) {
                        this.buffs.atk -= 0.1;
                        this.yfHasNestBuff = false;
                    }
                }

                if (this.yfNest.timer <= 0) {
                    this.heal(200);
                    this.yfNest = null;
                    
                    if (this.yfHasNestBuff) {
                        this.buffs.atk -= 0.1;
                        this.yfHasNestBuff = false;
                    }
                    floatTexts.push(new FloatText(this.x, this.y - 80, "+200", "green"));
                }
            }
            if (this.yfFlying) {
                this.isUntouchable = true;
                this.yfFlyTimer -= dt * timeScale;
                this.activeWarning = { type: 'circle', r: 150, color: 'rgba(200,200,200,0.5)', x: this.x, y: this.y };
                if (this.yfFlyTimer <= 0) {
                    this.yfFlying = false; this.isUntouchable = false; this.isCasting = false;
                    this.activeWarning = null; shakeAmount = 30; this.heal(1100);
                    if (Math.hypot(this.target.x - this.x, this.target.y - this.y) <= 150) this.target.takeDamage(500, 29);
                    for(let i=0; i<20; i++) particles.push(new Particle(this.x, this.y, "white", "normal", "💨", 2.0));
                }
            }
        }

        // Wen Kang (28) Passive & Buffs
        if (this.charIdx === 28) {
            const joy = this.id === 1 ? p1Touch : p2Touch;
            this.wenStationary = (Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1);
            
            if (this.wenAiming) this.applyStatus('superArmor', 100);
            if (this.wenHealTimer > 0) {
                this.wenHealTimer -= dt * timeScale;
                this.heal(100 * (dt / 1000));
            }
            if (this.wenS3DashBuff > 0) {
                this.wenS3DashBuff -= dt * timeScale;
                this.buffs.speed += 0.3;
                this.applyStatus('superArmor', 100);
            }
        }

        // Constance (27) Passive & S2 & S3 logic
        if (this.charIdx === 27) {
            if (this.hp < 1000) {
                this.consRegenActive = true;
            }
            if (this.consRegenActive) {
                if (this.hp >= this.maxHp / 2) {
                    this.consRegenActive = false;
                } else {
                    this.heal(80 * (dt / 1000));
                }
            }
            if (this.hp < 1500 && this.hp > 0) {
                this.buffs.speed += 0.4;
            }
            if (this.consS1SpeedBuff > 0) {
                this.consS1SpeedBuff -= dt * timeScale;
                this.buffs.speed += 0.2;
            }
            if (this.consTetherActive) {
                this.target.isCasting = true
                this.consTetherTimer -= dt * timeScale;
                this.consTetherTick += dt * timeScale;
                
                if (!this.target.isUntouchable) {
                    let pullAng = Math.atan2(this.y - this.target.y, this.x - this.target.x);
                    this.target.x += Math.cos(pullAng) * 1.5 * timeScale;
                    this.target.y += Math.sin(pullAng) * 1.5 * timeScale;
                }
                
                if (this.consTetherTick >= 1000) {
                    this.consTetherTick -= 1000;
                    this.target.takeDamage(30 * (this.consS3Active ? 1.2 : 1), 27);
                    this.heal(80);
                }
                if (this.consTetherTimer <= 0) {
                    this.target.isCasting = false;
                    this.consTetherActive = false;
                }
            }
            if (this.consS3Active) {
                this.consS3Timer -= dt * timeScale;
                this.consS3TickDmg += dt * timeScale;
                this.consS3TickHeal += dt * timeScale;
                this.consS3TickPull += dt * timeScale;
                
                if (this.consS3TickHeal >= 500) {
                    this.consS3TickHeal -= 500;
                    this.heal(40);
                }
                
                if (dist(this, this.target) <= 180) {
                    if (this.consS3TickDmg >= 1000) {
                        this.consS3TickDmg -= 1000;
                        this.target.takeDamage(60 * 1.2, 27); 
                    }
                    if (this.consS3TickPull >= 2000) {
                        this.consS3TickPull -= 2000;
                        this.target.applyStatus('taunted', 800); 
                        this.target.tauntTarget = this;
                    }
                }
                
                if (this.consS3Timer <= 0) {
                    this.consS3Active = false;
                }
            }
        }

        // Yushan S2 Timer & Plant Zones
        if (this.charIdx === 26) {
            if (this.yushanEnhTimer > 0) {
                this.yushanEnhTimer -= dt * timeScale;
                if (this.yushanEnhTimer <= 0) this.yushanEnhanced = false;
            }
            
            let inPlantZone = false;
            let enemyInPlantZone = false;
            
            this.plantZones.forEach(z => {
                z.timer -= dt * timeScale;
                z.tickTimer = (z.tickTimer || 0) + dt * timeScale;
                
                let currentR = z.r * (this.yushanEnhanced ? 1.4 : 1.0);
                
                if (dist(this, z) < currentR) inPlantZone = true;
                if (dist(this.target, z) < currentR) {
                    enemyInPlantZone = true;
                    if (z.type === 's1') {
                        this.target.applyStatus('slow', 1000);
                        this.target.buffs.slow = Math.min(this.target.buffs.slow, 0.6);
                        if (z.tickTimer >= 1000) {
                            let act = this.target.takeDamage(100, 26);
                            if (this.yushanEnhanced) this.heal((act.hpDmg + act.shieldDmg) * 0.2);
                        }
                    }
                }
                if (z.tickTimer >= 1000) z.tickTimer = 0;
                
                if (z.timer <= 0 && z.type === 's3') {
                    for(let i=0; i<20; i++) {
                        let ang = (Math.PI*2 * i) / 20;
                        particles.push(new Particle(z.x, z.y, "pink", "normal", "🌺", 1.0, 2, this.angle)); 
                    }
                    if (dist(this.target, z) < currentR) {
                        let act = this.target.takeDamage(300, 26);
                        if (this.yushanEnhanced) this.heal((act.hpDmg + act.shieldDmg) * 0.2);
                        this.target.applyStatus('bound', 2000);
                    }
                }
            });
            
            this.plantZones = this.plantZones.filter(z => z.timer > 0);
            
            if (inPlantZone) {
                this.heal(70 * (dt / 1000));
                this.yushanInPlant = true;
            } else {
                this.yushanInPlant = false;
            }
            
            if (enemyInPlantZone) {
                this.target.applyStatus('slow', 100);
                this.target.buffs.slow = Math.min(this.target.buffs.slow, 0.7);
            }
            
            if (this.yushanEnhanced) {
                this.buffs.atk = 1.2;
            } else {
                this.buffs.atk = 1.0;
            }
        }

        if(this.charIdx === 21){
            this.applyStatus("divineShow", 9999);
        }

        // 仁見狼 (24) Update Logic
        if (this.charIdx === 24) {
            if (this.zhenUltTimer > 0) {
                this.zhenUltTimer -= dt * timeScale;
                if (this.zhenUltTimer <= 0) floatTexts.push(new FloatText(this.x, this.y - 80, "自保結束", "gray"));
            }

            let passiveBuff = 0;
            if (this.zhenEnhTimer > 0) {
                this.zhenEnhTimer -= dt * timeScale;
                passiveBuff = 0.15; 
            }

            let spdBuff = 1.0;
            if (this.zhenS2SpeedTimer > 0) {
                this.zhenS2SpeedTimer -= dt * timeScale;
                spdBuff -= 0.20;
            }
            if (this.zhenUltTimer > 0) {
                spdBuff -= 0.30;
            }
            this.zhenAtkSpeedBuff = Math.max(0.1, spdBuff);

            if (this.zhenAppliedBuff === undefined) this.zhenAppliedBuff = 0;
            this.buffs.speed -= this.zhenAppliedBuff;
            this.buffs.atk -= this.zhenAppliedBuff;
            
            this.zhenAppliedBuff = passiveBuff;
            
            this.buffs.speed += this.zhenAppliedBuff;
            this.buffs.atk += this.zhenAppliedBuff;
        }

        // JingCha Passive
        if (this.charIdx === 13) {
            if (this.assaultTimer > 0) {
                this.assaultTimer -= dt * timeScale;
                if (this.assaultTimer <= 0) this.assaultStacks = 0;
            }
            let bonus = 1 + (this.assaultStacks * 0.01);
            this.buffs.atk = bonus; this.buffs.speed *= bonus;
            
            if (this.cops.length > 0) {
                this.cops[0].timer -= dt * timeScale;
                if (this.cops[0].timer <= 0) this.cops = [];
                else {
                    this.buffs.speed *= 1.4; this.buffs.atk *= 1.4;
                    this.cops.forEach((c, i) => {
                        c.x = this.x + (i===0?-30:30); c.y = this.y;
                    });
                    this.copShootTimer += dt * timeScale;
                    if (this.copShootTimer > 100) {
                        this.cops.forEach(c => {
                            for(let k=0; k<2; k++) {
                                projectiles.push(new Projectile(c.x, c.y, Math.atan2(this.target.y-c.y, this.target.x-c.x), 15, "blue", 1, this, "", 0.5));
                            }
                        });
                        this.copShootTimer = 0;
                        this.heal(5*2*2);
                    }
                    this.copRocketTimer += dt * timeScale;
                    if (this.copRocketTimer > 5000) {
                        projectiles.push(new Projectile(this.x, this.y, Math.atan2(this.target.y-this.y, this.target.x-this.x), 10, "red", 300, this, "🟥", 1.0, null, (e)=> { e.applyStatus('slow', 1000); e.buffs.slow=0.9; this.heal(100); }, 20));
                        this.copRocketTimer = 0;
                    }
                }
            }
        }

        // Nicholas Chewing
        if (this.charIdx === 12) {
            if(this.chewing){
                this.chewingTimer -= dt * timeScale;
                if (this.chewingTimer <= 0) {
                    this.chewing = false; this.chewingState = 'yummy';
                    let val = 200; 
                    if(Math.random()<0.33) val=200; else if(Math.random()<0.66) val=400; else val=1000;
                    
                    if (this.hp + val > this.maxHp) {
                        this.shield += (this.hp + val - this.maxHp);
                        this.hp = this.maxHp;
                    } else {
                        this.hp += val;
                    }
                    floatTexts.push(new FloatText(this.x, this.y-80, "Yummy!", "green"));
                    setTimeout(() => this.chewingState = '', 2000);
                }
            }
        }

        if (this.charIdx === 8) {
            if (this.shiliLifelineActive) { this.shiliLifelineTimer -= dt * timeScale; if (this.shiliLifelineTimer <= 0) this.shiliLifelineActive = false; }
            if (this.shiliLifelineCd > 0) { this.shiliLifelineCd -= dt * timeScale; this.shiliLifelineShown = false; } else if (!this.shiliLifelineShown) { floatTexts.push(new FloatText(this.x, this.y - 80, "獲得保命", "green")); this.shiliLifelineShown = true; }
        }

        // Jingshan S2 Speed
        if (this.charIdx === 25 && this.jsS2SpeedTimer > 0) {
            this.jsS2SpeedTimer -= dt * timeScale;
            this.buffs.speed += 0.15;
        }

        // Jingshan Passive & S3
        if (this.charIdx === 25) {
            this.buffs.atk = 1 + (this.jsStacks * 0.01);
            if (this.truthState) {
                this.applyStatus('superArmor', 100);
                this.truthTimer -= dt * timeScale;
                this.truthTick += dt * timeScale;
                this.truthStunTick += dt * timeScale;
                
                if (this.truthTick >= 250) {
                    this.truthTick = 0;
                    if (dist(this, this.target) <= 300) {
                        this.target.takeDamage(10, 25);
                        this.addJsStack();
                    }
                }
                
                if (this.truthStunTick >= 2000) {
                    this.truthStunTick = 0;
                    this.activeWarning = { type: 'circle', r: 300, color: 'rgba(128,0,128,0.5)', x: this.x, y: this.y };
                    setGameTimeout(() => this.activeWarning = null, 150);
                    if (dist(this, this.target) <= 300) {
                        this.target.applyStatus('stunned', 1000);
                    }
                }
                
                if (this.truthTimer <= 0) {
                    this.truthState = false;
                    if (dist(this, this.target) <= 300) {
                        this.target.takeDamage(150 * this.buffs.atk, 25);
                        this.target.applyStatus('stunned', 2000);
                        this.addJsStack();
                    }
                    this.addShield(250);
                    this.heal(200);
                    shakeAmount = 20;
                    for (let i = 0; i < 30; i++) particles.push(new Particle(this.x, this.y, "purple", "normal", "🔮", 1.5));
                }
            }
        }

        if (this.status.taunted > 0 && this.tauntTarget) {
            if (!this.isUntouchable) {
                let ta = Math.atan2(this.tauntTarget.y - this.y, this.tauntTarget.x - this.x);
                this.x += Math.cos(ta) * this.speed * 0.5; this.y += Math.sin(ta) * this.speed * 0.5;
                this.status.taunted -= dt * timeScale;
                return;
            }
        }
        
        for(let k in this.cd) { 
            if (k === 's3' && this.charIdx === 5 && this.isJimingUlt) continue; 
            if(this.cd[k] > 0) {
                let reduction = 0.8;
                if(this.charIdx === 11 && this.marsBuffTimer > 0) reduction = 1.1; 
                if(this.charIdx === 25 && this.jsStacks >= 50) reduction *= 1.25;
                this.cd[k] -= dt * timeScale * reduction;
            }
        }

        for(let s in this.status) if(this.status[s] > 0) this.status[s] -= dt * timeScale;
        if(this.heartBroken > 0) this.heartBroken -= dt * timeScale;

        if(this.stateTimer > 0) {
            this.stateTimer -= dt * timeScale;
            if(this.stateTimer <= 0) {
                this.buffs.atk = 1.0; 
                if(this.charIdx === 1 && this.taiUltActive) { this.taiUltActive = false; this.cd.s1 = 0; this.cd.s2 = 0; floatTexts.push(new FloatText(this.x, this.y-100, "CD Reset!", "orange")); }
                if(this.charIdx === 6 && this.commanderMode) {
                    this.commanderMode = false;
                    if (dist(this, this.target) < 300) {
                        this.target.takeDamage(this.soldiers.length * 40, 6);
                        particles.push(new Particle(this.target.x, this.target.y, "purple", "normal", "💥", 2.0));
                    }
                    this.soldiers = [];
                    floatTexts.push(new FloatText(this.x, this.y-80, "Mode End", "gray"));
                }
                if(this.charIdx === 7) this.micahEnhanced = false;
                if(this.charIdx === 9 && this.bokeClone) { this.bokeClone = null; }
            }
        }
        if(this.flame > 150){this.flame = 150}
        if(this.buffs.slow < 1.0) { this.buffs.slow = Math.min(1.0, this.buffs.slow + 0.005 * timeScale); }
        if (this.struggleSpeedStacks > 0) { if (Math.random() < 0.01) this.struggleSpeedStacks = Math.max(0, this.struggleSpeedStacks - 1); this.buffs.speed += this.struggleSpeedStacks * 0.05; }
        if (this.target && this.target.charIdx === 5 && !this.target.isJimingUlt) { this.struggleSpeedStacks = 0; }
        if (this.charIdx === 1) { if ((this.hp / this.maxHp) < 0.5) { this.taiRegenTimer += dt * timeScale; if (this.taiRegenTimer >= 1000) { this.heal(40); this.taiRegenTimer = 0; } } else { this.taiRegenTimer = 0; } }
        if (this.charIdx === 44) { if (this.yProtection >= 1 && this.ySuper == false) { this.yRegenTimer += dt * timeScale; if (this.yRegenTimer >= 200) { this.yProtection -= 1; this.yRegenTimer = 0; } } else { this.yRegenTimer = 0; } }
        if (this.charIdx === 10) { this.hanhanRegenTimer += dt; if(this.hanhanRegenTimer >= 1000) { this.heal(50); this.hanhanRegenTimer = 0; } }
        // Jiming Passive
        if (this.charIdx === 5) {
            if (this.speedStackTimer > 0) { this.speedStackTimer -= dt * timeScale; if (this.speedStackTimer <= 0) this.speedStacks = 0; }
            let speedBonus = Math.min(0.5, this.speedStacks * 0.125); this.buffs.speed += speedBonus; let dmgBonus = (speedBonus / 0.2) * 0.1; this.buffs.atk = 1.0 + dmgBonus;
            if (this.isJimingUlt) {
                this.jimingUltTimer -= dt * timeScale;
                if (this.jimingUltZone.active && !this.isJimingDash) {
                    let a = Math.atan2(this.y - this.jimingUltZone.y, this.x - this.jimingUltZone.x);
                    this.x = this.jimingUltZone.x + Math.cos(a) * (this.jimingUltZone.r - 20); 
                    this.y = this.jimingUltZone.y + Math.sin(a) * (this.jimingUltZone.r - 20);
                    if (dist(this.target, this.jimingUltZone) > this.jimingUltZone.r) this.endJimingUlt();
                }
                if (dist(this.target, this.jimingUltZone) < this.jimingUltZone.r) { 
                    this.target.applyStatus('disarmed', 100); 
                    this.target.buffs.slow = 0.30; 
                }
                if (this.jimingUltTimer <= 0) { this.endJimingUlt(); }
            }
        }
        // Swordman
        if(this.charIdx === 4) {
            if(this.isChargingUlt) { this.angle = this.ultLockedAngle; }
            let speedMod = 0.0; if(this.critStacks >= 2) speedMod += 0.3; if(this.missBuffTimer > 0) speedMod += 0.3; this.buffs.speed += speedMod; 
            if(this.missBuffTimer > 0) { 
                this.missBuffTimer -= dt * timeScale; this.buffs.atk = 1.1; 
            } else if(this.stateTimer <= 0) {
                this.buffs.atk = 1.0; 
            }
            if (this.comboTimer > 0) {
                this.comboTimer -= dt * timeScale; 
                if (this.comboTimer <= 0) {
                    if (this.comboCount > 0) {
                        let healAmount = this.comboCount * 0;
                        this.heal(healAmount);
                        floatTexts.push(new FloatText(this.x, this.y - 100, `+${healAmount}`, "#2ecc71")); 
                    } this.comboCount = 0; 
                }
            }
        }
        if(this.charIdx === 3) {
            if(!this.isRageMode && this.rage >= 3) { this.isRageMode = true; this.rageTimer = 10000; this.buffs.atk = 1.2; }
            if(this.isRageMode) { this.rageTimer -= dt * timeScale; this.healTickTimer += dt * timeScale; if(this.healTickTimer >= 1000) { this.heal(90); this.healTickTimer = 0; } if(this.rageTimer <= 0) { this.isRageMode = false; this.rage = 0; this.buffs.atk = 1.0; } }

            if(!this.isRageEnh && this.rageEnh == 1) { this.isRageEnh = true; this.rageEnhTimer = 5000;}
            if(this.isRageEnh) { this.rageEnhTimer -= dt * timeScale; if(this.rageEnhTimer <= 0) { this.isRageEnh = false; this.rageEnh = 0;} }
        }
        
        // Commander (6)
        if(this.charIdx === 6) {
            if (this.commanderMode) { this.buffs.speed *= 0.8; this.applyStatus('superArmor', 100); }
            if (Date.now() - this.lastHitTime > 5000) this.buffs.atk = 1.0;
            if (this.commDamageTaken > 1000) { this.heal(500); this.addShield(500); this.commDamageTaken = 0; floatTexts.push(new FloatText(this.x, this.y-80, "Passive!", "gold")); } else { this.commDamageTaken = Math.max(0, this.commDamageTaken - 0.5 * dt * timeScale); }
            
            if (this.soldiers.length > 0) {
                this.soldiers = this.soldiers.filter(s => s.hp > 0);
                if (this.soldiers.length === 0 && this.commanderMode) { this.commanderMode = false; floatTexts.push(new FloatText(this.x, this.y-100, "Army Defeated", "gray")); }
                this.soldiers.forEach(s => {
                    s.timer = (s.timer || 0) + dt * timeScale;
                    if(s.timer > 1000) {
                        if(s.type === 'trap' || s.type === 'soldier') {
                            this.heal(5);
                        }
                        s.timer = 0;
                    }
                    if (s.type === 'trap') {
                        if (dist(s, this.target) < 50) {
                            s.type = 'soldier'; s.hp = 300; s.maxHp = 300;
                            this.target.takeDamage(50, 6);
                            this.target.applyStatus('slow', 2000); this.target.buffs.slow = 0.8;
                        }
                    }
                    else if (s.type === 'soldier') {
                        if(this.commanderMode) {
                            let tx = this.x + 40 * Math.cos(this.angle); let ty = this.y + 40 * Math.sin(this.angle); 
                            let baseAngle = this.angle;
                            let perpAngle = baseAngle + Math.PI/2;
                            let idx = this.soldiers.indexOf(s);
                            let total = this.soldiers.length;
                            let spacing = 30;
                            let offset = -((total-1)*spacing)/2 + idx * spacing;
                            let targetX = tx + Math.cos(perpAngle) * offset;
                            let targetY = ty + Math.sin(perpAngle) * offset;
                            s.x += (targetX - s.x) * 0.2; s.y += (targetY - s.y) * 0.2;
                        } else {
                            if(dist(s, this.target) < 100) { if (!s.atkCd) s.atkCd = 0; if (s.atkCd <= 0) { this.target.takeDamage(50, 6); s.atkCd = 1000; } else s.atkCd -= dt * timeScale; }
                        }
                    }
                });
            }
        }

        // Micah (7)
        if (this.charIdx === 7) {
            this.fundsTimer += dt * timeScale;
            if (this.fundsTimer >= 1000) { this.funds = Math.min(100, this.funds + 1); this.fundsTimer = 0; } 
            if(this.funds >= 100) {
                this.micahHealTimer += dt * timeScale;
                if(this.micahHealTimer >= 1000) {
                    this.heal(66);
                    floatTexts.push(new FloatText(this.x, this.y-60, "+100", "gold"));
                    this.micahHealTimer = 0;
                }
            } else {
                this.micahHealTimer = 0;
            }
        }
        
        if(this.charIdx === 48){
            this.yinTimer += dt * timeScale;
            if (this.yinTimer >= 1000) { this.yinFuel = Math.min(100, this.yinFuel + 5); this.yinTimer = 0; } 
        }

        if (this.charIdx === 19) {
            if(this.soundAmount < 500){
                this.fundsTimer += dt * timeScale;
                if (this.fundsTimer >= 2000) { this.soundAmount = Math.min(500, this.soundAmount + 50); this.fundsTimer = 0; } 
            } else {
                this.soundAmount = 500
            }

            this.leoTimer += dt * timeScale;
            if (this.leoTimer >= 3000) { this.leoEnAtk = Math.min(3, this.leoEnAtk + 1); this.leoTimer = 0; } 
        }
        
        if(this.charIdx === 52){
            this.axeTimer -= dt * timeScale;
            if (this.axeTimer <= 0) {this.axeTimer = 10000; if(this.axeRage >= 1){this.axeRage -= 1}}
        }
        
        if(this.charIdx === 51){
            this.makTimer -= dt * timeScale;
        }
        
        if(this.charIdx === 53 && this.mbPineapple){
            this.mbTimer -= dt * timeScale;
        }

        if(this.charIdx === 17){
            this.chillTimer -= dt * timeScale;
            if(this.chillTimer < 0){
                this.chillTimer = 0;
            }
        }

        // Shili (8)
        if (this.charIdx === 8) {
            if(this.woundTimer > 0) this.woundTimer -= dt * timeScale;
            else if (this.target && this.target.wounds > 0 && Math.random() < 0.05) this.target.wounds--;
            let now = Date.now(); this.damageTakenHistory = this.damageTakenHistory.filter(d => now - d.time < 5000);
        }

        if(this.charIdx === 48){
            if(this.candleClone){
                this.candleClone.life -= dt * timeScale; 
                if(this.candleClone.life <= 0) { this.candleClone = null; }  
                else if(dist(this, this.candleClone) < 50) {
                    this.yinFuel += 15;
                    this.heal(200);
                    this.speed *= 1.5;
                    setGameTimeout(()=> this.speed = this.speed/1.5, 2000)
                    this.candleClone = null;
                    floatTexts.push(new FloatText(this.x, this.y, "蠟燭已被拾取！", "gray"));
                }
            }
        }

        // Boke (9) - Marks logic
        if(this.charIdx === 9) {
            if(this.bokeClone) { 
                this.bokeClone.life -= dt * timeScale; 
                if(this.bokeClone.life <= 0) { this.bokeClone = null; } 
                else if(dist(this.target, this.bokeClone) < 100) {
                    this.target.takeDamage(425, 9); floatTexts.push(new FloatText(this.target.x, this.target.y, "👎", "gray"));
                    this.bokeClone = null;
                    this.heal(450); 
                }
                if(this.bokeClone) this.applyTaunt(this.target, 100);
            }
            if(this.target && this.target.activeMarks) {
                this.target.activeMarks.forEach(m => {
                    if(Date.now() - m.time > 2000 && !m.triggered) {
                        this.target.takeDamage(267, 9);
                        m.triggered = true; 
                    }
                });
                this.target.activeMarks = this.target.activeMarks.filter(m => !m.triggered);
            }
            if(this.bokeClone) { this.buffs.speed += 0.2; }
        }

        // Mars (11)
        if (this.charIdx === 11) { 
            let inFire = false;
            this.marsFireZones.forEach(z => {
                z.timer -= dt * timeScale;
                z.tickTimer = (z.tickTimer || 0) + dt * timeScale;
                if(dist(this, z) < 60) inFire = true;
                if(dist(this.target, z) < 60) {
                    if(z.tickTimer > 1000) {
                        this.target.takeDamage(20, 11);
                        z.tickTimer = 0;
                    }
                } 
            });
            this.marsFireZones = this.marsFireZones.filter(z => z.timer > 0);
            
            if (this.marsRing && this.marsRing.active) {
                this.marsRing.x = this.x; this.marsRing.y = this.y; 
                this.marsRing.timer -= dt * timeScale;
                this.marsRing.dmgTimer = (this.marsRing.dmgTimer || 0) + dt * timeScale;
                if(this.marsRing.timer <= 0) this.marsRing.active = false;
            } else {
                if(dist(this.target, this.marsRing) < 120) {
                    if(this.marsRing.dmgTimer > 1000) {
                        this.target.takeDamage(50, 11);
                        this.marsRing.dmgTimer = 0;
                    }
                    this.target.buffs.slow = 0.5;
                }
            }

            if(inFire) {
                this.heal(90 * (dt/1000)); 
                this.energy = Math.min(1000, this.energy + 50 * (dt/1000));
            } else {
                this.energy = Math.min(1000, this.energy + 20 * (dt/1000));
            }
            
            if (this.isCasting && this.marsS3State > 0) {
                this.applyStatus('superArmor', 100); 
                this.marsS3Timer += dt * timeScale;
                
                if (this.marsS3State === 1) { 
                    if(this.marsS3Timer % 50 < 20) particles.push(new Particle(this.x + Math.cos(this.marsS3Timer)*40, this.y + Math.sin(this.marsS3Timer)*40, "orange", "normal", "🔥", 0.5));
                    if(this.marsS3Timer > 800) {
                        this.marsS3State = 2; this.marsS3Timer = 0;
                        this.ultTargetX = this.target.x; this.ultTargetY = this.target.y;
                        this.activeWarning = { type:'circle', r: 120, x: this.ultTargetX, y: this.ultTargetY, color: 'orange' }; 
                        this.energyConsumed = this.energy; this.energy = 0;
                    }
                } else if (this.marsS3State === 2) { 
                    this.marsS3State = 3;
                } else if (this.marsS3State === 3) { 
                    let distToTarget = dist(this, {x:this.ultTargetX, y:this.ultTargetY});
                    let step = 35 * timeScale;
                    if(distToTarget > step) {
                        let ang = Math.atan2(this.ultTargetY - this.y, this.ultTargetX - this.x);
                        this.x += Math.cos(ang) * step; 
                        this.y += Math.sin(ang) * step; 
                        particles.push(new Particle(this.x, this.y, "red", "normal", "", 0.5));
                    } else {
                        this.x = this.ultTargetX; this.y = this.ultTargetY;
                        this.marsS3State = 0; 
                        this.isCasting = false; 
                        this.activeWarning = null;
                        
                        let dmg = 500 + (this.energyConsumed / 100) * 100;
                        if(dist(this, this.target) < 120) { 
                            this.target.takeDamage(dmg, 11); 
                            this.target.applyStatus('stunned', 1000);
                        }
                        shakeAmount = 40; 
                        for(let i=0; i<300; i++) particles.push(new Particle(this.x, this.y, "orange", "normal", "🔥", 3.0));
                        this.marsBuffTimer = 5000; 
                    }
                }
            }
        }

        // Carson (14)
        if (this.charIdx === 14 && this.luckStacks == 6) {
            this.forestMode = true;
            if(this.forestMode == true) {
                this.heal(300);
                this.luckStacks = 0;
                this.cd.s1 = 0;
                this.cd.s2 = 0;
                this.cd.s3 = Math.max(0, this.cd.s3 - 3000);
                floatTexts.push(new FloatText(this.x, this.y - 100, "被動生效!", "green"));
                this.forestMode = false;
            }
        } 

        // Hanhan S3 Active update
        if(this.charIdx === 10 && this.activeWarning && this.activeWarning.type === 'circle') {
            this.activeWarning.x = this.x; this.activeWarning.y = this.y;
        }
        
        if(this.target && this.target.hp > 0 && !this.isLock && this.target.isVisible) {
            if (this.charIdx !== 4 || !this.isChargingUlt) { 
                if(this.charIdx === 6 && (this.commMoveLock == true || this.isCasting)) { } 
                else if(this.charIdx === 18 && (this.hsMoveLock == true && this.autoaim == false)) { } 
                else if(this.charIdx === 23 && (this.uniS1 == true)) { } 
                else if(this.charIdx === 23 && (this.uniAim == true)) { } 
                else if (this.charIdx === 6 && (this.isCasting || this.commMoveLock)) { }
                else { 
                    if((this.target.charIdx === 49 && this.target.riseTrans == true) || this.charIdx === 6 || (this.charIdx === 44 && this.yAim == true) || this.charIdx === 10 || (this.charIdx === 18 && this.autoaim == false) || (this.charIdx === 19 &&  this.leoUlt == true) || (this.charIdx === 21 && this.divineDash == true) || this.charIdx === 23 || this.charIdx === 27 || (this.charIdx === 28 && !this.wenBasicAim)) {
                        const joy = this.id===1?p1Touch:p2Touch;
                        if(Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) this.angle = Math.atan2(joy.joyY, joy.joyX);
                    } else {
                        this.angle = Math.atan2(this.target.y - this.y, this.target.x - this.x); 
                    }
                }
            }
        }
    }

    enhanceAtk(){
        this.enhancedAtk = true;
        document.getElementById(`p${this.id}-btn-atk`).classList.add('special-active');
    }

    angleCalculate(mode, nomove="off"){
        let joy = this.id===1?p1Touch:p2Touch;
        if(mode === "hand"){
            if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1){
                return Math.atan2(joy.joyY, joy.joyX)
            }else if(nomove === "on"){
                return this.angle
            }else{
                return null
            }
        }else{
            return this.angle
        }
    }

    // FIXED (bug #1): `joy` was referenced before its `let` declaration →
    //   ReferenceError whenever `nomove === "off"`. Declared it above the guard.
    // FIXED (bug #2): `A || B && C` was parsed as `A || (B && C)`. Added parens
    //   so the aim-angle branch only fires when hand-mode AND joystick moved.
    // FIXED: the "no movement" guard used `||` (any axis small → abort). Used
    //   `&&` so both axes must be small, which is what "no input" actually means.
    dash(mode, dist, time, warningColor, rectW, rectH, nomove){
        function getEasingFraction(durationMs, completionTarget = 0.99) {
            const frames = durationMs / 16;
            const remainingDistance = 1 - completionTarget;
            return 1 - Math.pow(remainingDistance, 1 / frames);
        }
        let joy = this.id === 1 ? p1Touch : p2Touch;
        if (nomove === "off" && Math.abs(joy.joyX) <= 0.1 && Math.abs(joy.joyY) <= 0.1) {
            return null;
        }
        let fraction = getEasingFraction(time)
        this.isCasting = true;
        this.activeWarning = { type:'rect', l:rectW, h:rectH, color: warningColor };
        let aimAngle = this.angle;
        if (mode === "hand" && (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)) {
            aimAngle = Math.atan2(joy.joyY, joy.joyX);
        }
        let tx = this.x + Math.cos(aimAngle)*dist, ty = this.y + Math.sin(aimAngle)*dist; 
        let sInt = setGameInterval(() => { this.x += (tx - this.x)*fraction; this.y += (ty - this.y)*fraction; }, 16);
        setGameTimeout(() => {
            clearInterval(sInt);
            this.isCasting = false; 
            this.activeWarning = null;
        }, time);
    }

    takeDamage(dmg, attackerCharIdx = -1, isCrit = false) {
        if(this.isUntouchable) return { hpDmg: 0, shieldDmg: 0 };

        // 刀俠 (43) 雙刀大絕：所有傷害轉換為真傷，吸血量增加50%
        let atkP = (attackerCharIdx !== -1 && p1.charIdx === attackerCharIdx) ? p1 : (p2.charIdx === attackerCharIdx ? p2 : null);
        if (atkP && atkP.charIdx === 43 && atkP.dxS3DualTimer > 0 && dmg > 0) {
            // FIXED (bug #6): pass attackerCharIdx through so downstream passives
            //   (Leo's respect, Stone's reflect, etc.) can attribute the hit.
            this.trueDamage(dmg, attackerCharIdx)
            if (this.hp <= 0) { this.hp = 1; this.takeDamage(9999, 43); }
            
            atkP.heal(dmg * 0.50);
            return { hpDmg: dmg, shieldDmg: 0 };
        }

        // 智者 (40) 二技能預判攔截
        if (this.charIdx === 40 && this.zzS2Active && dmg > 0) {
            floatTexts.push(new FloatText(this.x, this.y - 100, "解！", "cyan", 30));
            this.cd.s2 = Math.max(0, this.cd.s2 - 5000);
            this.heal(dmg * 0.2);
            this.zzS2EnhancedAtk = true;
            this.cd.atk = 0;
            this.zzS2Active = false; this.zzS2Timer = 0;
            
            this.isUntouchable = true;
            setTimeout(() => this.isUntouchable = false, 50);
            this.status.stunned = 0; this.status.disarmed = 0; this.status.frozen = 0; this.status.bound = 0; this.status.taunted = 0;
            
            shakeAmount = 20;
            for(let i=0; i<20; i++) particles.push(new Particle(this.x, this.y, "cyan", "normal", "🛡️", 1.5));
            return { hpDmg: 0, shieldDmg: 0 };
        }

        // 元能宗師 (39) 被動：二技能減傷與受擊回血
        if (this.charIdx === 39 && this.ynShieldTimer > 0 && dmg > 0) {
            this.heal(dmg * 0.3);
            dmg *= 0.5;
        }

        if (this.charIdx === 35 && dmg > 0) {
            if (this.clovisFlying) {
                let energyCost = dmg / 10;
                if (this.clovisEnergy >= energyCost) {
                    this.clovisEnergy -= energyCost;
                    return { hpDmg: 0, shieldDmg: 0 };
                } else {
                    this.clovisEnergy = 0;
                    return { hpDmg: 0, shieldDmg: 0 };
                }
            }
            if (this.hp <= dmg && this.clovisPassiveCd <= 0) {
                this.triggerClovisPassive();
                return { hpDmg: 0, shieldDmg: 0 };
            }
        }

        // Deep Sea (32) Death Defy (分裂被動)
        if (this.charIdx === 32 && this.shPassiveCd <= 0 && this.hp - dmg <= 0 && !this.shInPassive) {
            this.passiveWasActivated = true;
            this.hp = this.maxHp * 0.3;
            this.shPassiveCd = 60000;
            this.shInPassive = true;
            this.shPassiveTimer = 10000;
            this.isTransparent = true;
            this.buffs.speed += 0.5;
            
            for(let i=0; i<200; i++) particles.push(new Particle(this.x, this.y, "blue", "normal", "💦", 1.2));
            
            this.shPuddles = [];
            for(let i=0; i<4; i++) {
                let ang = Math.random() * Math.PI * 2;
                let dist = 150 + Math.random() * 40;
                this.shPuddles.push({ x: this.x + Math.cos(ang) * dist, y: this.y + Math.sin(ang) * dist, r: 40 });
            }
            floatTexts.push(new FloatText(this.x, this.y - 100, "分裂重生！", "blue"));
            return { hpDmg: 0, shieldDmg: 0 };
        }

        // Yifeng Death Defy
        if (this.charIdx === 29 && this.yfPassiveReady && this.hp - dmg <= 0 && !this.yfFlying) {
            this.hp = 1; this.yfPassiveReady = false; this.yfPassiveCd = 100000;
            this.yfFlying = true; this.yfFlyTimer = 2000;
            floatTexts.push(new FloatText(this.x, this.y - 100, "從天而降！", "white"));
            return { hpDmg: 0, shieldDmg: 0 };
        }

        // Nicholas Chewing Interrupt
        if (this.charIdx === 12) {
            if(this.chewing){
                this.chewingState = 'vomit';
                this.chewing = false; this.chewingTimer = 0;
                this.target.cd.s3 = Math.max(0, this.target.cd.s3 - 10000);
                floatTexts.push(new FloatText(this.x, this.y-80, "噁!", "green"));
                if(this.stolenSkill) {
                    let enemy = this.target;
                    if(this.stolenSkill === 's1') enemy.cd.s1 -= 4000;
                    if(this.stolenSkill === 's2') enemy.cd.s2 -= 5000;
                    if(this.stolenSkill === 's3') enemy.cd.s3 -= 15000;
                }
            }
        }

        if(this.charIdx === 20){
            if(dmg < 200){
                if(this.holdBall == true){
                    return { hpDmg: 0, shieldDmg: 0 };
                } else {
                    this.holdBall = false;
                }
            } else {
                if(this.holdBall == true){
                    this.holdBall = false;
                }
            }
        }
        
        if(this.charIdx === 47){
            if(dmg >= 0 && this.musicCooldown == false){
                this.musicNotes -= 5;
                this.musicCooldown = true;
                setGameTimeout(()=> this.musicCooldown = false, 500)
            }

            if(dmg >= 0 && this.kikiUlt){
                if(this.musicShield >= 0){
                    this.musicShield -= dmg;
                    return { hpDmg: 0, shieldDmg: 0 };
                } else {
                    this.cd.s3 = 35000;
                    this.musicShield = 0;
                    this.kikiUlt = false;
                    this.status.disarmed = 0;
                }
            }
        }

        if(this.charIdx === 48){
            const joy = this.id === 1 ? p1Touch : p2Touch;
            if((this.yinFuel >= 30 && dmg > this.hp) && this.yinCooldown == false){
                this.yinCooldown = true;
                setGameTimeout(()=> this.yinCooldown = false, 500)
                this.yinFuel -= 30;
                this.heal(200);
                let aimAngle = this.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
                    aimAngle = Math.atan2(joy.joyY, joy.joyX);
                this.angle = aimAngle;
                let tx = this.x + Math.cos(aimAngle)*250, ty = this.y + Math.sin(aimAngle)*250;
                let sInt = setGameInterval(() => {this.x += (tx - this.x)*0.7; this.y += (ty - this.y)*0.7; }, 16);
                setGameTimeout(() => {clearInterval(sInt)}, 150);
                shakeAmount = 20;
                for(let i=0; i<20; i++) particles.push(new Particle(this.x, this.y, "lime", "normal", "🔥", 1.5));
                floatTexts.push(new FloatText(this.x, this.y-80, "本生燈會證明一切！", "red"));
                return { hpDmg: 0, shieldDmg: 0 };
            }
        }

        if(this.charIdx === 49){
            if(dmg >= 0 && this.riseTrans == true){
                this.riseTrans = false;
                this.isTransparent = false;
                floatTexts.push(new FloatText(this.x, this.y-80, "隱身狀態被打斷", "red"));
            }
        }

        if(this.charIdx === 19){
            if(this.respectState == true){
                this.isUntouchable = true;
                if(dmg >= 0){
                    this.target.takeDamage(500);
                    // FIXED (bug #7): was "Stunned" (capital S), so applyStatus
                    //   set this.target.status.Stunned which nothing ever reads.
                    //   Leo's respect-hit never actually stunned the target.
                    this.target.applyStatus("stunned", 2000);
                    this.respectState = false;
                    this.isUntouchable = false;
                    shakeAmount = 20;
                    floatTexts.push(new FloatText(this.x, this.y-80, "你尊重係唔係掉左落街啊？!", "red"));
                    return { hpDmg: 0, shieldDmg: 0 };
                }
            } else {
                setGameTimeout(()=> this.isUntouchable = false, 50);
            }
        }
        
        if (this.charIdx === 24) {
            if (this.zhenUltTimer > 0 && this.hp - dmg <= 0) {
                if (this.hp <= 280) {
                    this.hp = 1000;
                    this.zhenUltTimer = 0;
                    floatTexts.push(new FloatText(this.x, this.y - 100, "絕境重生！", "red"));
                    for(let i=0; i<30; i++) particles.push(new Particle(this.x, this.y, "red", "normal", "🩸", 2.0));
                    return { hpDmg: 0, shieldDmg: 0 };
                } else {
                    this.hp = 1;
                    let healAmt = dmg * 0.5;
                    this.heal(healAmt);
                    
                    if (this.target) {
                        this.target.takeDamage(healAmt, 24);
                        floatTexts.push(new FloatText(this.target.x, this.target.y - 80, "代價返還！", "red"));
                    }
                    this.zhenUltTimer = 0;
                    floatTexts.push(new FloatText(this.x, this.y - 100, "免死觸發！", "red"));
                    return { hpDmg: 0, shieldDmg: 0 };
                }
            }
        }

        // JingCha Passive
        if (this.charIdx === 13) {
            this.assaultStacks = Math.min(50, this.assaultStacks + 1);
            this.assaultTimer = 5000;
        }

        if (this.charIdx === 8 && this.shiliLifelineCd <= 0 && this.hp - dmg <= 0) {
            this.hp = 1;
            this.shiliLifelineActive = true;
            this.shiliLifelineTimer = 2000;
            this.shiliLifelineCd = 60000;
            this.shiliLifelineShown = false; 
            this.cd.s3 = Math.max(0, this.cd.s3 - 10000);
            floatTexts.push(new FloatText(this.x, this.y - 100, "保命!", "red"));
            return { hpDmg: 0, shieldDmg: 0 };
        }

        if (this.charIdx === 15) {
            if (this.stoneAddShd === true) {
                setGameTimeout(() => this.addShield(Math.min(dmg * 0.3)), 500)
            }

            if(this.stoneS3 === true){
                this.target.takeDamage(Math.min(dmg * 0.15))
            }

            if(this.stoneUndying == true && dmg >= this.hp){
                // FIXED (bug #4): was `this.target.dmg *= 0.5` — writing to a
                //   phantom property on the OTHER player (undefined * 0.5 = NaN,
                //   then dropped). Intent was clearly "halve incoming damage".
                dmg *= 0.5;
                this.stoneAddShd = false;
                this.undyingStatus = true;
                this.hp = 1800;
                this.isCasting = true;
                floatTexts.push(new FloatText(this.x, this.y - 100, "身如頑石", "gray"));
                setGameTimeout(()=> this.undyingStatus = false, 100)
                setGameTimeout(() => {this.cd.s1 = 0; this.cd.s2 = 0; this.cd.s3 = Math.max(0, this.cd.s3 = 0);this.stoneAddShd = true; this.isCasting = false; floatTexts.push(new FloatText(this.x, this.y - 100, "魂鑄不朽!", "red")); this.stoneUndying = false;},3000)
                setGameTimeout(() => this.stoneUndying = true, 80000)
            }
        }

        if(this.undyingStatus == true){
            this.hp = 1800;
            return{hpDmg: 0, shieldDmg: 0 };
        }

        if (this.shiliLifelineActive && this.hp - dmg <= 0) {
            this.hp = 1;
            return { hpDmg: 0, shieldDmg: 0 };
        }

        if(this.hp <= 0) return { hpDmg: 0, shieldDmg: 0 };

        // Tolo (37) Passive: S3 期間被擊中恢復 20 點平衡
        if (this.charIdx === 37 && this.tlS3Active && dmg > 0) {
            this.tlBalance = Math.min(100, this.tlBalance + 20);
            floatTexts.push(new FloatText(this.x, this.y - 60, "+20 平衡", "gray"));
        }
        
        if (this.charIdx === 6) this.commDamageTaken += dmg;
        if (this.charIdx === 7) this.funds = Math.min(100, this.funds + dmg/25); 
        if (this.charIdx === 8) this.damageTakenHistory.push({time: Date.now(), amount: dmg});
        if (this.charIdx === 10) this.capacity = Math.min(2000, this.capacity + dmg * 0.3); 
        
        if (this.wounds > 0) { dmg *= 1.2; this.woundTimer = 10000; }
        let reduction = 1.0;
        if (attackerCharIdx !== 4) { 
            if(this.yProtection >= 1){
                if (this.charIdx === 44 && this.ySuper == true) reduction *= 0.2*(1/(this.yCombo/2));
                if (this.charIdx === 44 && this.ySuper == false) reduction *= 0.2;
            }
            if (this.charIdx === 6 && this.commanderMode) reduction *= 0.8;
            if (this.charIdx === 7 && this.funds >= 100) reduction *= 0.7;
            if (this.charIdx === 10 && this.capacity < 2500) reduction *= 0.85; 
            if (this.charIdx === 26 && this.yushanInPlant) reduction *= 0.9;
            if (this.charIdx === 31 && this.yhInSmokeFlag) reduction *= 0.6; 
            if (this.charIdx === 37 && this.tlS3Active) reduction *= 0.8;
            if (this.charIdx === 42 && this.slState === 0) reduction *= 0.85;
            if (this.charIdx === 45 && this.jWeakened === true) reduction *= 0.65;
        } else {
            if(this.yProtection >= 1){
                if (this.charIdx === 44 && this.ySuper == true) reduction *= 0.2*(1/(this.yCombo/2));
                if (this.charIdx === 44 && this.ySuper == false) reduction *= 0.2;
            }
        }
        dmg *= reduction;

        if (this.charIdx === 5 && this.isJimingUlt && this.jimingUltZone.active) { if (dist(this.target, this.jimingUltZone) < this.jimingUltZone.r) { this.speedStacks = Math.floor(this.speedStacks / 2); floatTexts.push(new FloatText(this.x, this.y - 120, "Speed Lost!", "gray", 16)); } }
        let finalDmg = dmg * (this.heartBroken > 0 ? 1.2 : 1.0);
        let hpDmg = 0, shieldDmg = 0;
        if (this.shield > 0) { if (this.shield >= finalDmg) { shieldDmg = finalDmg; this.shield -= finalDmg; } else { shieldDmg = this.shield; hpDmg = finalDmg - this.shield; this.shield = 0; } } else { hpDmg = finalDmg; }
        this.hp -= hpDmg;

        // 記錄模仿者變身期間造成的傷害
        let attacker = (attackerCharIdx !== -1 && attackerCharIdx === this.target.charIdx) ? this.target : null;
        if (attacker && attacker.mimIsPuppet) {
            attacker.mimPuppetDmgDealt += (hpDmg + shieldDmg);
        }

        if (this.charIdx === 4 && hpDmg > 0) { this.damageTakenAccumulator += hpDmg; while(this.damageTakenAccumulator >= 100) { this.damageTakenAccumulator -= 100; this.cd.s3 = Math.max(0, this.cd.s3 - 500); } }
        if (this.charIdx === 5 && hpDmg > 0) { this.speedStacks = Math.floor(this.speedStacks / 2); }
        if (hpDmg > 0) { shakeAmount = 10; floatTexts.push(new FloatText(this.x, this.y - 50, `-${Math.round(hpDmg)}`, "#ff4d4d")); }

        // 元能宗師 (39) 被動：點到為止
        if (attackerCharIdx === 39 && this.hp <= 0 && !this.isYnS3Execute) {
            let excess = Math.abs(this.hp) + 1;
            this.hp = 1;
            let master = [p1, p2].find(p => p.charIdx === 39);
            if (master) master.heal(excess);
        }

        if (this.hp <= 0) {
            this.hp = 0;
            if (this.mimIsPuppet) {
                this.endMimicPuppet();
                this.hp = Math.max(1, this.hp);
                return { hpDmg, shieldDmg }; 
            }
            this.triggerDeath(attackerCharIdx);
        }
        return { hpDmg, shieldDmg }; 
    }

    // FIXED (bug #6): added attackerCharIdx param so downstream passives can
    //   attribute the hit correctly. Also swapped `parseInt(0 - dmg)` for
    //   `Math.round(-dmg)` — parseInt(0.7) rounds toward zero and produced "0"
    //   for any sub-1 damage. The two internal takeDamage() calls now forward
    //   the attacker through too.
    trueDamage(dmg, attackerCharIdx = -1){
        if(this.isUntouchable) return { dmg : 0 };
        if(this.charIdx === 44){
            this.takeDamage(dmg, attackerCharIdx)
        } else {
            if(dmg < this.hp){
                this.hp -= dmg;
            } else {
                if(this.target.charIdx != 54){
                    this.hp = 1
                    setGameTimeout(()=> this.takeDamage(dmg, attackerCharIdx), 10)
                } else {
                    this.hp = 1
                }
            }
            floatTexts.push(new FloatText(this.x, this.y - 100, Math.round(-dmg), "white"));
        }
    }

    // ==================================================================
    // PRESERVED FROM ORIGINAL — your paste was truncated inside heal().
    // Paste the original method bodies back in unchanged (no canvas code
    // existed in them, so no Pixi migration is needed here):
    //
    //   heal(amt) { ... }
    //   addShield(amt) { ... }
    //   applyStatus(kind, duration) { ... }
    //   triggerDeath(attackerCharIdx) { ... }
    //   endJimingUlt() { ... }
    //   endMimicPuppet() { ... }
    //   applyTaunt(target, duration) { ... }
    //
    // (The trailing `}` of `class Player` follows the last of those methods.)
    // ==================================================================
}
