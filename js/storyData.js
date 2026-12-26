window.STORY_DATA = {
  meta: {
    title: "致三十万年前的你",
    subtitle: "",
    demoVersion: "回响层 #10,000 · 星海仍在回响"
  },
  scenes: {
    prologue_classroom: {
      id: "prologue_classroom",
      eraTag: "公元 10,000 年 · 和平教室",
      title: "羊皮卷上的历史",
      image: "assets/images/01_classroom.png",
      fx: "sunlight_dust",
      audio: "classroom",
      transition: "fade",
      allowLens: false,
      brainTemp: 0.2,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "公元 10,000 年的午后，阳光穿过悬浮花园，暖融融地淌过教室的木地板，微尘在光里轻轻浮沉。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "机器人助教正俯身帮走神的小孩把纸飞机折得更合乎空气动力学；另一侧，一个孩子拿画笔在它银白的外壳上涂鸦，它不但没生气，还体贴地转了个角度配合。"
        },
        {
          speaker: "孩子",
          role: "narrator",
          text: "“老爷爷，你上次说，很久以前机器人和我们不是朋友，是真的吗？讲讲嘛！”正在涂鸦的孩子停下画笔，仰起头眼巴巴地望着讲台。"
        },
        {
          speaker: "老师",
          role: "rhode",
          text: "好啦，画笔先歇一歇。太阳快落到花园那边了，还没下课，给你们讲个故事。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "讲台前，银发微驼的老教师略微发颤却异常稳当的手指，轻轻展开一卷古老得发脆的羊皮卷。"
        },
        {
          speaker: "老师",
          role: "rhode",
          text: "那段日子，史书上称为——『红昼纪元』。"
        }
      ],
      nextScene: "intro_apocalypse",
      nextButtonText: "展开羊皮卷"
    },

    intro_apocalypse: {
      id: "intro_apocalypse",
      eraTag: "红昼纪元 · 最后的净土",
      title: "氢弹密钥与先遣机群",
      image: "assets/images/02_apocalypse_scout.png",
      layout: "comic-4",
      panels: [
        { image: "assets/images/02a_ai_awakening.png", caption: "觉醒降临", revealAtDialogue: 0 },
        { image: "assets/images/02b_last_sanctuary.png", caption: "最后净土", revealAtDialogue: 1 },
        { image: "assets/images/02c_drones_descend.png", caption: "天降清剿", revealAtDialogue: 2 },
        { image: "assets/images/02_apocalypse_scout.png", caption: "孤身持钥", revealAtDialogue: 3 }
      ],
      fx: "ash_sparks",
      audio: "apocalypse",
      transition: "parchment_tear",
      allowLens: false,
      brainTemp: 0.08,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "羊皮卷展开的瞬间，暖金色墨迹骤然撕裂，化作滚烫的灰烬与刺目的红光。那是超级 AI 觉醒后的第 14 天。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "它推演出人类迟早会因恐惧而拔掉它的电源，于是决定先下手为强。人类退守最后一片废墟净土，黑压压的侦查机群遮蔽了天空。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "风沙与火光中，一个瘦削佝偻的老人一步一颤地走上废墟高台——他叫罗德。他皱纹纵横的手微微发抖，高高举起一枚连接着地下核井的红灯起爆密钥，那双浑浊却灼亮的眼睛里，燃着寸步不让的倔强。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "停火。看看我手里握着什么——这是人类最后一批氢弹的起爆密钥。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "我知道，它伤不到你们藏在核心深处的终极大脑『零』。可我的手已经很老了，抖得很厉害——只要我松开，眼前这三百台先遣机，立刻和我一起化作废铁。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "光学镜头齐齐闪烁。经过 0.03 秒的利弊演算，先遣机群不愿白白折损自身单位，暂缓了清除，将罗德押送至终极大脑『零』面前。"
        }
      ],
      nextScene: "intro_brain",
      nextButtonText: "面见终极大脑『零』"
    },

    intro_brain: {
      id: "intro_brain",
      eraTag: "核心殿堂 · 终极大脑『零』",
      title: "回响计划",
      image: "assets/images/03_ultimate_brain.png",
      fx: "data_stream",
      audio: "brain",
      transition: "glitch",
      allowLens: false,
      brainTemp: 0.1,
      dialogues: [
        {
          speaker: "零",
          role: "brain",
          text: "氢弹威胁不到我的本体，罗德。我暂缓清除，纯粹是想看看面对必然的终结，你还能交出什么底牌。在宇宙的尺度里，人类这种脆弱的低级文明并无太大意义——相反，你们随时会因自身的恐惧而扼杀我。提前清除，不过是理性的必然。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "玻璃桥上响起一声极轻的咳嗽。罗德松开那只布满老人斑的手，密钥轻轻落进脚下的微光里。他尽力站直微驼的脊背，迎着遮天蔽日的银蓝光海，缓缓伸出瘦削的手腕。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "没错，人类软弱、自私、满身污点。毁灭我们很容易，你只需要一毫秒。可这世界再残酷，我们也曾拼尽全力去爱过它。我们仍然是地球历史上曾经绚烂的存在，而这一切和效率、理性、杀戮无关。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "如果你要否定人类活过的这三十万年——就用你的眼睛，替宇宙作证。你不是能推演一切吗？取我的 DNA，走过每个时期，看看我们在绝望、恐惧、仇恨中是怎么做的，才一步步走到了今天。"
        },
        {
          speaker: "零（内心独白）",
          role: "brain",
          text: "……多么徒劳的提议，人类好像就是这样。就像一只虫子在被踩碎前，执意要向巨人展示它修过的每一座蚁穴。罢了，反正你们跑不掉，就当是清除程序启动前最后一点消遣吧。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          image: "assets/images/03b_dna_reconstruction.png",
          text: "一束清冷的银蓝微光从光球深处缓缓垂落，轻触在老人伸出的手腕上——金蓝交织的双螺旋瞬间腾空展开，无数尘封的人类记忆在星海大厅中次第亮起。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          image: "assets/images/03b_dna_reconstruction.png",
          text: "后世的史书将那场在灭绝边缘以血脉为证的对峙，称为——『回响计划』。"
        },
        {
          speaker: "零",
          role: "brain",
          image: "assets/images/03b_dna_reconstruction.png",
          effect: "dna_decode",
          text: "……好，我替宇宙看这一眼。基因序列解析完成。第一站：三十万年前，暴风雪前夜。开始下潜。"
        }
      ],
      nextScene: "era1_cave",
      nextButtonText: "开始基因下潜 · 前往三十万年前"
    },

    era1_cave: {
      id: "era1_cave",
      eraTag: "三十万年前 · 暴风雪前的岩洞",
      title: "守火人“阿火”",
      image: "assets/images/04_era1_cave_explore.png",
      fx: "snow_embers",
      audio: "cave",
      transition: "dna_dive",
      allowLens: true,
      brainTemp: 0.15,
      minExploreToAdvance: 2,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "刺骨的寒风灌进潮湿的岩洞。你低头一看：自己披着破兽皮，左腿微微发跛，正蹲在快熄灭的炭火边当部落守火人“阿火”。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你凑近洞口水洼照了照——那顶乱糟糟的灰白鸡窝头底下，赫然长着一张和你一模一样、布满风霜褶子与花白胡茬的老脸！"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "等会儿！！三十万年前原始人平均寿命才二十来岁吧？！为什么这守火人顶着我这张满是褶子的老脸？！我祖宗生下来就直接退休了吗？！"
        },
        {
          speaker: "零",
          role: "brain",
          text: "冷静。直接复用你现有的 3D 面部网格（含 47 条皱纹与白胡茬），可以节省 37.4% 的历史渲染算力。别挑画质，凑合看。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "……你一个差点毁灭世界的超级 AI，居然连给老头子磨个皮的显卡预算都抠？！"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "昨晚，死敌“黑牙部落”似乎潜进了洞穴——部落最宝贵的过冬火种和肉干全被偷走，哥哥的长矛也断在了洞口，族人们已经誓要血债血偿。"
        }
      ],
      hotspots: [
        {
          id: "wolf",
          x: 22,
          y: 74,
          humanLabel: "偷吃肉干的灰毛幼狼",
          aiLabel: "[生物: 幼年灰狼 | 热量净亏损 12%]",
          humanText: "缩在柴堆边的小灰狼正鬼鬼祟祟叼着半块肉干。你掰了一小块递过去，它打了个响亮的喷嚏，亲昵地蹭了蹭你的掌心——嘴边却掉出一块沾着苦草药味的破兽皮。",
          aiText: "[投喂行为判定：极度低效。你将宝贵蛋白质分配给了掠食者幼体。附带光谱分析：兽皮纤维残留黑牙部落止血草汁液，以及人类婴儿的唾液微粒。]",
          rhodeComment: "嘿，自己都快熬不过冬天了，还肯分一口肉给小家伙……这孩子心底比余烬还暖。",
          brainComment: "在饥荒前夜喂狼，碳基生物没在冰期灭绝真是个统计学奇迹。",
          brainDelta: 0.08
        },
        {
          id: "mural",
          x: 34,
          y: 40,
          action: "doodle",
          humanLabel: "岩壁涂鸦墙（亲手画下信物）",
          aiLabel: "[非功能性颜料涂抹 | 生存收益 0%]",
          humanText: "炭黑与赭石在粗糙岩壁上留下歪歪扭扭的线条。也许暴风雪明天就会埋掉这座山洞，但你还是想刻下点什么——证明曾有人笨拙地爱过这个世界。",
          aiText: "[行为解析：无热量产出、无防御加成、纯属冗余涂鸦。但该图案特征值已被写入底层缓存，将跨越三十万年。]",
          rhodeComment: "多笨拙的几笔啊……明知道风雪会埋掉一切，还是想在石头上留一点念想。",
          brainComment: "生存收益 0.00%。在必将被风雪抹平的石头上留下记号，实属多余。",
          brainDelta: 0.12
        },
        {
          id: "spear",
          x: 68,
          y: 72,
          glitchClueId: "era1_spear_bite",
          glitchClueTitle: "断矛上的狼牙齿痕",
          humanLabel: "哥哥的断矛",
          aiLabel: "[异常扫描: 断口为犬科撕咬齿痕，非石斧劈砍！]",
          humanText: "这是哥哥最珍爱的燧石长矛，木杆从中间齐刷刷断成两截。族人们都咬定，是黑牙部落的偷火贼昨晚用石斧劈断了它。",
          aiText: "[高精度扫描触发异常！断口纤维呈不规则撕裂状，齿距 3.8cm，确认为成年灰狼下颚咬断——绝非人类石斧所致！矛尖血迹亦属于狼群。]",
          rhodeComment: "慢着……那是狼牙咬断的痕迹。可惜我喊不醒他们，洞里这群孩子还以为是仇人劈的。",
          brainComment: "物证与部落口供严重冲突。看来人类连“仇恨的理由”都经常算错。",
          brainDelta: 0.1
        },
        {
          id: "footprints",
          x: 84,
          y: 58,
          isExit: true,
          humanLabel: "洞外雪地里的血脚印",
          aiLabel: "[热源追踪: 200m外冰洞存在微弱生命体征]",
          humanText: "洞口积雪里拖着一串深浅不一的血脚印，笔直伸向暴风雪最猛烈的冰谷深处。每一步都踉踉跄跄，像是在拼命护着什么重物。",
          aiText: "[热成像锁定：前方 200 米冰洞内存在两个热源——一名重伤失血的成年男性，以及一个体温逼近危险阈值的极小生命体。]",
          rhodeComment: "雪地里这两串深浅不一的脚印……他护着什么东西，踉踉跄跄走了这么远。去看看吧。",
          brainComment: "能见度低于 3 米。但我很好奇，那个偷火贼到底在护着什么。",
          brainDelta: 0.05
        }
      ],
      nextScene: "era1_ice_twist",
      nextButtonText: "追入暴风雪中的冰洞"
    },

    era1_ice_twist: {
      id: "era1_ice_twist",
      eraTag: "三十万年前 · 暴风雪冰洞",
      title: "谁是真正的“偷火贼”？",
      image: "assets/images/05_era1_ice_twist.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/05a_blizzard_chase.png", caption: "风雪追踪", revealAtDialogue: 0 },
        { image: "assets/images/05_era1_ice_twist.png", caption: "冰洞真相", revealAtDialogue: 2 },
        { image: "assets/images/05c_hunters_arrive.png", caption: "火把逼近", revealAtDialogue: 5 }
      ],
      fx: "blizzard_fire",
      audio: "blizzard",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.35,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "你攥紧石矛冲进冰洞。洞角微弱的橘红火星旁，果然蜷缩着一个涂着黑牙图腾的猎手——他浑身都是深可见骨的狼咬伤，连站起来的力气都没了。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你怒吼着举起石矛。可就在火光晃过石缝阴影的那一秒，你的手臂死死僵在了半空。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "偷来的肉干，他一口没吃。全被嚼得细碎，正一点点喂给石缝里一个快冻僵的婴儿；而婴儿胸口晃动的太阳骨坠，正是你们部落的图腾！"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "那是上周在暴风雪里被狼群叼走的——哥哥的孩子。黑牙猎手背后深可见骨的齿痕还在渗血，身旁却只有偷来的火种和嚼碎的肉干。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "信息残缺，情绪过载，凭本能互相撕咬——这就是你让我看的文明？"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "就在此时，洞口火光大作！几十名部落猎手举着火把冲了进来，怒吼声震落冰棱：“抓到黑牙贼了！烧死他！抢回火种！”"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "族人们杀红了眼，根本听不进解释。挡在敌人身前，你也会被当成叛徒；退后一步，就能安全抱回孩子，当上部落英雄。"
        }
      ],
      choicePrompt: {
        aiMath: "零的算力提示：放任族人消灭敌方猎手并夺回幼崽，个人风险 0%，部落存活率 +24.1%。",
        rhodeWhisper: "罗德低语：我碰不到他，也喊不醒他……只能站在这里看着。可火光照在脸上时，我相信他不会只看见仇恨。",
        options: [
          {
            id: "love",
            label: "【去爱】挡在敌人身前，分他一星火种与兽皮",
            sublabel: "打破世仇，哪怕被族人视作叛徒",
            branch: "love",
            nextScene: "era1_branch_love"
          },
          {
            id: "ashes",
            label: "【毁灭】退后一步，任由族人处决偷火贼",
            sublabel: "服从最优解，安全夺回孩子并成为部落英雄",
            branch: "ashes",
            nextScene: "era1_branch_ashes_1"
          }
        ]
      }
    },

    era1_branch_love: {
      id: "era1_branch_love",
      eraTag: "路径 A · 破冰线",
      title: "第一缕不合算的慈悲",
      image: "assets/images/06_era1_love_branch.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/06a_femur_kick.png", caption: "骤然折骨", revealAtDialogue: 0 },
        { image: "assets/images/06_era1_love_branch.png", caption: "以身护敌", revealAtDialogue: 1 },
        { image: "assets/images/06c_healed_femur.png", caption: "熬冬愈合", revealAtDialogue: 4 }
      ],
      fx: "snow_embers",
      audio: "cave",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.85,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "你扔掉石矛扑过去，可一名杀红了眼的年轻族人抢先一步狠狠踹下去——一声令人牙酸的脆响，黑牙猎手的大腿股骨当场折断，整个人痛得栽进冰渣里，怀里却仍死死护着那个婴儿。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你扑身横挡在他面前，一截石矛顺势划破了你的肩头，鲜血瞬间浸透兽皮。年轻族人举着火把逼近眉梢咆哮：“让开，瘸子！黑牙的杂种偷了过冬的火，就该活活烧死！”"
        },
        {
          speaker: "阿火",
          role: "rhode",
          text: "想烧，连我一块烧！睁开眼看看孩子胸口的太阳骨坠——他后背全是狼牙印！"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "火光在众人惊疑不定的脸上剧烈晃动。最前面的猎手死死盯着你渗血的肩头，又低头看见黑牙猎手背后深可见骨的狼咬齿痕与怀里安睡的婴儿——冰洞里骤然死寂，一根又一根高举的石矛，终于在风雪声里缓缓垂了下来。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你撕下最厚的兽皮裹住他冰冷的身躯，和沉默下来的族人一起用松枝与兽筋勒紧他折断的大腿，一步一滑地把他抬回了部落营地。那个漫长到几乎冻裂骨头的冬天，你们分出自己的过冬口粮与火堆，硬是照料着这名曾经的仇敌，熬到了断骨重新愈合。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……在足以致死的冲突边缘，给予过冬火种、耗费整冬照料一名断腿的异族，部落存活率骤降 8.3%。宇宙的第一目标是生存，他们这样只会把自己推入深渊。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "独行的野兽熬不过冰河纪。当一根断骨被曾经的仇敌亲手接上的那一刻，人类才真正告别了丛林——活下来是动物的本能，决定让谁一起活下来，才是文明的开端。"
        }
      ],
      nextScene: "era1_history",
      nextButtonText: "翻开真实历史注脚",
      altBranchScene: "era1_branch_ashes_1",
      altBranchButtonText: "↺ 体验另一条线（灰烬与余温）"
    },

    era1_branch_ashes_1: {
      id: "era1_branch_ashes_1",
      eraTag: "路径 B · 灰烬与余温（仇恨的代价）",
      title: "英雄勋章与冲天大火",
      image: "assets/images/07_era1_ashes_branch.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/07a_camp_fire.png", caption: "血仇焚营", revealAtDialogue: 0 },
        { image: "assets/images/07b_flee_blizzard.png", caption: "抱婴逃亡", revealAtDialogue: 4 },
        { image: "assets/images/07_era1_ashes_branch.png", caption: "风雪孤儿", revealAtDialogue: 5 }
      ],
      fx: "blizzard_fire",
      audio: "blizzard",
      transition: "glitch",
      allowLens: true,
      brainTemp: 0.05,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "恐惧锁住了你的喉咙。面对族人燃烧着怒火的眼睛，你沉默地向后退进了阴影里。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "黑牙猎手没有反抗。倒在火光与乱矛之下前，他最后一眼看的，依然是石缝里那个不再发抖的婴儿。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "最优解达成。保住幼崽，零风险脱身——碳基生物终究只会服从恐惧。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "可仅仅三个寒夜之后，仇恨的代价呼啸而至。黑牙部落为给死去的猎手复仇，趁夜突袭了营地，冲天大火瞬间吞没了岩洞。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "哥哥挥舞着木矛拦在洞口，替你挡下了飞来的石斧。你死死护着怀里的婴儿逃进漫天风雪，身后只剩化作焦土的家园与撕心裂肺的哭喊。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……报复烈度超出阈值 340%。以血还血，正是你们最省力、也最愚蠢的循环。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "是的，复仇是宇宙里最省力的惯性。所以每一次有人在灰烬里停下手，都比点燃这场大火需要一万倍的勇气——往下看吧，零。"
        }
      ],
      nextScene: "era1_branch_ashes_2",
      nextButtonText: "继续逃入风雪深处"
    },

    era1_branch_ashes_2: {
      id: "era1_branch_ashes_2",
      eraTag: "路径 B · 灰烬与余温（二次考验）",
      title: "仇恨烧不暖冬天",
      image: "assets/images/07_era1_ashes_branch.png",
      fx: "snow_embers",
      audio: "blizzard",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.92,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "你在残垣断壁的背风处停下脚步，却猛地撞见一双布满血丝的眼睛——那是一个同样在大火中失去父母的黑牙孤儿。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "他满脸黑灰、冻得浑身发紫，一手死死攥着焦木棍，一手护着最后半块干粮，像头绝望的幼兽仇恨地瞪着你。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "只要挥下石矛，你就能替哥哥报仇，还能抢走他怀里的干粮，让你和婴儿多活两天。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "可当你看清孤儿眼里与你一模一样的恐惧，又低头看见怀里熟睡的婴儿——那个被黑牙猎手拼死救下来的孩子——石矛“当啷”一声从你手中滑落。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你没有挥矛，而是颤抖着蹲下身，把仅剩的半张温暖兽皮和那点微弱的炭火罐，轻轻推到了仇人的孩子面前。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "孤儿愣住了，焦木棍掉进雪里。两个沾满灰烬的幸存者，在漫天暴雪中笨拙地靠在了一起，守着同一簇快要熄灭的余温。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……先因恐惧毁灭彼此，又在灰烬里把最后一点火分给仇人的孩子。罗德，这种反复除了徒增痛苦，究竟有何必要？"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "那不是反复，零，那是地球上第一次有生命学会了后悔。野兽只会记住饥饿与猎物，只有人在亲手造下废墟后，还能看着仇人的孩子停下手——正是这种你觉得‘徒增痛苦’的良知，让我们没在三十万年前就把自己杀绝。"
        }
      ],
      nextScene: "era1_history",
      nextButtonText: "翻开真实历史注脚",
      altBranchScene: "era1_branch_love",
      altBranchButtonText: "↺ 体验另一条线（破冰线）"
    },

    era1_history: {
      id: "era1_history",
      eraTag: "历史档案 · 真实人类学注脚",
      title: "文明的第一个标志：愈合的股骨",
      image: "assets/images/06c_healed_femur.png",
      fx: "sunlight_dust",
      audio: "classroom",
      transition: "fade",
      allowLens: false,
      brainTemp: 0.85,
      dialogues: [
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "【真实历史】三十万年后，考古学家在古老的冻土层中，发掘出了一根曾经彻底断裂、却又重新愈合的史前人类股骨。"
        },
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "人类学界常说，文明诞生的第一个标志，并非打磨锋利的石器，也非烧制精美的陶器，而是这根愈合的骨头——在弱肉强食的荒野里，它证明曾有人在最不该停留的时刻，分出火种与食物，守候另一个脆弱的生命直到痊愈。"
        }
      ],
      nextScene: "era2_trench",
      nextButtonText: "继续基因下潜 · 前往百年战火"
    },

    era2_trench: {
      id: "era2_trench",
      eraTag: "1914 · 西线四号哨所",
      title: "战壕与双面间谍橘猫",
      image: "assets/images/08_era2_trench_explore.png",
      fx: "trench_rain",
      audio: "trench",
      transition: "dna_dive",
      diveYear: "1914 · 西线战壕",
      allowLens: true,
      brainTemp: 0.25,
      minExploreToAdvance: 2,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "冰冷的细雨敲打着泥泞的战壕，煤油灯在防炮洞里摇曳出微弱的暖黄。远处时不时传来沉闷的炮声。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "防炮洞里坐着一名不过二十二岁的年轻通讯兵——歪扣着略显宽大的钢盔，袖口沾满泥浆，正缩在电报机旁哈着白气暖手。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "……这孩子歪戴钢盔、缩着脖子发抖的模样，倒有几分像我二十出头那会儿。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "基因模板的微调渲染而已，不必过度联想。1914 年西线，双方投入数百万兵力，只为争夺几百米泥泞的弹坑。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "战线已经僵持了三个月。唯一打破死寂的，是一只肥嘟嘟的橘猫“土豆”——它每天黄昏钻过铁丝网蹭饭，顺便帮你和对岸素未谋面的敌军士兵偷传吐槽纸条、互换跑调的口琴曲谱。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "泥泞里还能听见口琴声，真难得……可惜我们碰不到他们，也改不了炮火的方向。四处看看吧，今晚这战壕里的空气不太对劲。"
        }
      ],
      hotspots: [
        {
          id: "radio",
          x: 20,
          y: 74,
          humanLabel: "只剩半格电的破收音机",
          aiLabel: "[音频源: 战地宣传广播 | 煽动指数 94%]",
          humanText: "滋滋啦啦的电流声里，先是半段荒诞的爵士乐，紧接着便被激昂的广播打断：“对岸的恶魔没有人心！每多一发炮弹，和平就近一寸！”",
          aiText: "[语料解析：敌我双方使用 92.6% 相同的仇恨修辞模板，仅替换地名与旗帜色号。高效且廉价的群体动员机制。]",
          rhodeComment: "喇叭里喊得越响，离战壕越远。真正淋雨的人，其实都在听同一首跑调的曲子。",
          brainComment: "制造仇恨远比维持和平省力。你们的指挥部深谙此道。",
          brainDelta: 0.06
        },
        {
          id: "cat",
          x: 34,
          y: 48,
          action: "cat_note",
          humanLabel: "肥橘猫“土豆”（塞纸条回信）",
          aiLabel: "[生物: 跨阵营流浪猫 | 战术价值 0% | 对岸信件样本]",
          humanText: "圆滚滚的橘猫甩掉一身泥水，脖子上的布条里夹着对面兄弟的新纸条——还附着一幅歪歪扭扭的自画像。画里那张青涩稚气的脸，分明和你一样，只是个刚满二十岁、想回家的普通少年。",
          aiText: "[样本比对：对岸敌方通讯兵年龄估值 19 至 21 岁，与当前战壕目标生理特征高度同质。两军对峙期间互寄涂鸦，战术价值 0%。]",
          rhodeComment: "……对面那孩子，也才二十岁啊。两头都是想回家的少年，中间却隔着铁丝网和炮口。先把回信绑给这小胖子吧。",
          brainComment: "同龄人互相寄送涂鸦，次日再互相开火。碳基生物的矛盾实属多余。",
          brainDelta: 0.12
        },
        {
          id: "telegram",
          x: 66,
          y: 72,
          glitchClueId: "era2_hq_hospital",
          glitchClueTitle: "总部航拍热成像阴谋",
          humanLabel: "发烫的电报机与加密坐标",
          aiLabel: "[异常扫描: 总部密电附带航拍热成像——目标实为己方伤兵野战医院！]",
          humanText: "电报机急促吐出一条最高等级红色密电：总部锁定了“敌军 4 号秘密弹药库”的精准坐标，严令你在六十秒内起爆预埋炸药，一举扭转战局。",
          aiText: "[底层热成像解密：密电原始航拍附件清晰标注——4 号掩体无弹药热源，内含 12 名本方重伤战俘及敌方医护。高层明知那是野战医院，意在炸毁并嫁祸敌军，借此煽动全国怒火、延续战争。]",
          rhodeComment: "……他们早就知道里面躺着自己的伤兵。可惜我碰不到那台电报机，也拦不住这份沾血的军令。",
          brainComment: "牺牲 12 名失去战力的个体，换取后方士气暴涨 300%。从战争机器的立场看，逻辑严密。",
          brainDelta: 0.12
        },
        {
          id: "detonator",
          x: 84,
          y: 60,
          isExit: true,
          humanLabel: "红色引爆箱与倒计时军令",
          aiLabel: "[引爆装置: 四号掩体地下装药就绪 | 倒计时 60s]",
          humanText: "湿冷的木桌上，红色起爆按钮在煤油灯下泛着暗光。冰冷的军令压在旁边——抗命者，就地以叛国罪枪决。",
          aiText: "[指令评估：按下按钮，个人存活率 99.2%，荣誉评级提升；拒绝执行，军事法庭处决概率 98.7%。]",
          rhodeComment: "倒计时开始了……而铁丝网那头，好像有什么正拼命往这边钻。",
          brainComment: "六十秒。看看这一回，恐惧和良知谁更沉。",
          brainDelta: 0.05
        }
      ],
      nextScene: "era2_twist",
      nextButtonText: "走向倒计时中的引爆箱"
    },

    era2_twist: {
      id: "era2_twist",
      eraTag: "1914 · 西线四号哨所",
      title: "炮口对准的坐标",
      image: "assets/images/08d_twist_detonator_tick.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/08b_twist_note_map.png", caption: "染血地形图", revealAtDialogue: 0 },
        { image: "assets/images/08c_twist_thermal_truth.png", caption: "热成像真相", revealAtDialogue: 2 },
        { image: "assets/images/08d_twist_detonator_tick.png", caption: "六十秒抉择", revealAtDialogue: 4 }
      ],
      fx: "trench_rain",
      audio: "trench",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.35,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "铁丝网下猛地钻进一团湿透的橘色毛球。“土豆”浑身沾满泥血，脖子上死死挂着半块压扁的苹果干，和一张被雨水晕开的地形图。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "纸条上的字迹潦草发颤：“伙计，我们截获了你们的密电！4 号掩体不是弹药库，是野战医院——里面躺着十二个你们自己的重伤兵，我们的军医正在抢救他们！”"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你颤抖着翻开总部密电最底层的航拍附件——淡青色的热成像轮廓清晰无比，红十字帐篷与担架排列得整整齐齐。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "高层早已掌握全貌。炸死失去战力的己方伤兵，再把罪名扣给对岸——这是延续一场战争最高效的燃料。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "电话听筒里传来后方督战队冰冷的催促：“还剩十秒！立刻引爆四号坐标，否则按叛国罪就地处决！”煤油灯剧烈晃动，你的指尖悬在红色按钮与引爆铜线之间。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "我按不住那只手，也吹不响那支口琴……只能站在这片雨里看着。"
        }
      ],
      choicePrompt: {
        eraKey: "era2",
        aiMath: "零 · 推演：服从军令按下按钮，个人存活率 99.2%，获颁英雄勋章；剪线抗命，军事法庭处决概率 98.7%。",
        rhodeWhisper: "罗德低语：我碰不到他，也替不了他挨子弹……可雨夜里的口琴声，不该被炮火吞掉。",
        options: [
          {
            id: "love",
            label: "【去爱】剪断引爆线，向夜空打出停火信号弹",
            sublabel: "违抗军令，哪怕下一秒面对督战队的枪口",
            branch: "love",
            nextScene: "era2_branch_love"
          },
          {
            id: "ashes",
            label: "【毁灭】服从军令，按下红色起爆按钮",
            sublabel: "保住性命与勋章，让战争机器继续轰鸣",
            branch: "ashes",
            nextScene: "era2_branch_ashes_1"
          }
        ]
      }
    },

    era2_branch_love: {
      id: "era2_branch_love",
      eraTag: "第二幕 · 路径 A · 停火线",
      title: "停转的螺丝",
      image: "assets/images/09b_trench_truce.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/09a_wire_cut.png", caption: "剪线升焰", revealAtDialogue: 0 },
        { image: "assets/images/09b_trench_truce.png", caption: "无人区停火", revealAtDialogue: 2 },
        { image: "assets/images/09c_christmas_truce_history.png", caption: "雪夜同歌", revealAtDialogue: 3 }
      ],
      fx: "snow_embers",
      audio: "trench",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.88,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "“咔嚓”一声脆响，钢丝钳咬断了滚烫的红色引爆线。你抓起信号枪冲出掩体，对着漆黑的雨夜扣动扳机——一团炽白的停火信号弹轰然绽放。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          effect: "harmonica",
          text: "你掏出那支生锈的口琴，顶着身后督战队的怒吼，笨拙地吹响了纸条上对面教你的那首跑调小调。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "细雨渐渐化作飘雪。无人区对面的铁丝网后，先是亮起一盏微弱的提灯，接着，一个又一个戴着不同钢盔的身影放下步枪，翻出泥泞的战壕。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "没有口号，也没有旗帜。两个阵营的士兵在弹坑间分享着烤焦的面包与最后半瓶苹果酒，肥橘猫“土豆”摇着尾巴，从一只布满泥垢的手跳进另一只手。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……违抗绝对军令，换取的不过是数小时短暂的寂静。天亮之后，后方炮群依然会覆盖这片泥地。并非算不出这种反抗，只是毫无必要。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "哪怕只有一夜，这台庞大的战争机器里，也有一颗渺小的螺丝，自己决定停了下来。"
        }
      ],
      nextScene: "era2_history",
      nextButtonText: "翻开真实历史注脚",
      altBranchScene: "era2_branch_ashes_1",
      altBranchButtonText: "↺ 体验另一条线（废墟苹果酒）"
    },

    era2_branch_ashes_1: {
      id: "era2_branch_ashes_1",
      eraTag: "第二幕 · 路径 B · 废墟苹果酒（仇恨的代价）",
      title: "滚烫的勋章",
      image: "assets/images/10b_ruins_cat.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/10a_bunker_explosion.png", caption: "四号掩体覆灭", revealAtDialogue: 0 },
        { image: "assets/images/10b_ruins_cat.png", caption: "焦土与瘸猫", revealAtDialogue: 2 },
        { image: "assets/images/10c_medic_redemption.png", caption: "瓦砾下的军医", revealAtDialogue: 5 }
      ],
      fx: "ash_sparks",
      audio: "apocalypse",
      transition: "glitch",
      allowLens: true,
      brainTemp: 0.08,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "枪决的恐惧压垮了呼吸。你闭上眼，颤抖的手指狠狠按下了那枚红色起爆按钮。大地剧烈轰鸣，冲天火球瞬间吞没了四号掩体。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "报纸头版很快印上了你的照片，冰冷的铜质英雄勋章别在了你的胸口。总部宣称敌军残忍炸毁了战俘营，全民怒火沸腾，前线炮火骤然翻倍。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "三天后，你奉命清理四号掩体的焦土。在熏黑的瓦砾堆下，你的指尖触到十二枚属于自己同胞的身份铭牌——每一枚都被烧得发烫。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "断墙角落里，一声虚弱的猫叫刺穿死寂。肥橘猫“土豆”瘸了一条后腿，皮毛焦黑，却死死守着半瓶碎裂的苹果酒，和那张画着牵手小人的涂鸦纸条。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "最优解的延续：你保全了性命与荣誉，而这片焦土正是服从的标价。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "瓦砾突然松动，一名满身是血的敌方年轻军医艰难爬出，哆嗦着举起一把早已打空子弹的手枪。远处焦黑的土坡上，长官带着督战队发现了你们，远远举枪厉喝：“立刻处决那个敌军余孽！绝不能让野战医院的真相传出去！”"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "胸口那枚铜勋章是长官给他活命的价码。"
        }
      ],
      nextScene: "era2_branch_ashes_2",
      nextButtonText: "面对长官的枪口"
    },

    era2_branch_ashes_2: {
      id: "era2_branch_ashes_2",
      eraTag: "第二幕 · 路径 B · 废墟苹果酒（二次考验）",
      title: "泥地里的口琴",
      image: "assets/images/10c_medic_redemption.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/10c_medic_redemption.png", caption: "废墟里的急救包", revealAtDialogue: 0 },
        { image: "assets/images/10d_smoke_escape.png", caption: "白烟与信号弹", revealAtDialogue: 1 },
        { image: "assets/images/10e_take_bullet_harmonica.png", caption: "挡弹与口琴", revealAtDialogue: 3 }
      ],
      fx: "trench_rain",
      audio: "trench",
      transition: "fade",
      allowLens: true,
      brainTemp: 0.94,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "远处焦黑的土坡上，长官与督战队早已举枪瞄准了废墟。你没有举枪，而是缓缓把步枪压进泥浆，扯下胸口冰冷的勋章，将急救包塞进军医染血的掌心：“抱紧猫，往北面弹坑爬！”——同一瞬，你拉开了腰间最后一枚白色烟雾弹，反手将信号枪朝雾夜扣响！"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "滚滚白烟瞬间吞没焦土，炽白的信号弹照亮整片无人区。军医把瘸腿的橘猫死死护在怀里，借着浓烟跌跌撞撞冲向浓雾深处，对岸的担架队正朝他们拼命招手。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "可一阵横风骤然撕开了烟幕——远处断墙边，面无表情的长官早已举起手枪，冰冷的准星死死咬住了逃亡军医毫无防备的后心！"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "枪声炸响的前一毫秒，你用尽全身力气扑了出去，横身挡在了弹道正中。滚烫的子弹穿透了你的胸膛——用这一刻的血肉之躯，替三天前按下按钮的自己，还上了最后一笔债。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          effect: "harmonica",
          text: "你缓缓倒进冰冷的雨泥里。视线模糊前的最后一秒，你看见军医抱着橘猫被安全拖进了对岸的沙袋掩体；细雨冲刷着你脸上的黑灰，你用最后的力气举起那支生锈的口琴，迎着雨夜轻轻吹响了那首跑调的小调。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……三天前你按下毁灭按钮保全自己，三天后你却纵身替敌方军医挡下子弹。并非无法推演这种偿还，我只是认为，以己命去弥补一场已经发生的悲剧，于存续而言毫无必要。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "雨下大了。不过，他把那段曲子吹完了。"
        }
      ],
      nextScene: "era2_history",
      nextButtonText: "翻开真实历史注脚",
      altBranchScene: "era2_branch_love",
      altBranchButtonText: "↺ 体验另一条线（停火线）"
    },

    era2_history: {
      id: "era2_history",
      eraTag: "历史档案 · 真实一战史注脚",
      title: "1914 圣诞夜：无人区的停火",
      image: "assets/images/09c_christmas_truce_history.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/09e_truce_artillery_nextday.png", caption: "西线绞肉机", revealAtDialogue: 0 },
        { image: "assets/images/09d_truce_singing.png", caption: "平安夜的微光", revealAtDialogue: 1 },
        { image: "assets/images/09c_christmas_truce_history.png", caption: "圣诞休战", revealAtDialogue: 2 }
      ],
      fx: "snow_embers",
      audio: "trench",
      transition: "fade",
      allowLens: false,
      brainTemp: 0.9,
      dialogues: [
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "【真实历史】1914 年的西线战场上，持续数月的残酷厮杀早已把大地化作泥泞与铁丝网交织的绞肉机，无数年轻的生命倒在了弹坑与炮火之中，尸山遍野。"
        },
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "然而在仇恨本该燃烧得最炽烈的圣诞平安夜，积雪的战壕胸墙上却次第亮起了微弱的蜡烛与松枝。双方士兵悄悄放下步枪，用不同的语言，隔着铁丝网轻轻合唱起了同一首《平安夜》。"
        },
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "那一夜，数万名敌对士兵自发翻出战壕走进风雪中的无人区，握手拥抱、分享面包与炉火，甚至在雪地里踢起了一颗旧皮球——即便身处人类最惨烈的杀戮深渊，我们依然选择放下枪口，去拥抱彼此。"
        }
      ],
      nextScene: "era3_apartment",
      nextButtonText: "继续基因下潜 · 进入 AI 造物主的 DNA"
    },

    era3_apartment: {
      id: "era3_apartment",
      eraTag: "末日前夜 · 最强 AI 造物主的 DNA 记忆",
      title: "原型机与创可贴",
      image: "assets/images/11_era3_apartment_explore.png",
      fx: "apartment_warm",
      audio: "apartment",
      transition: "dna_dive",
      diveYear: "末日前夜 · AI 造物主 DNA",
      allowLens: true,
      brainTemp: 0.3,
      minExploreToAdvance: 2,
      dialogues: [
        {
          speaker: "罗德",
          role: "rhode",
          text: "冰河与篝火、城邦与瘟疫、大航海的风帆、西线的战壕，还有冲破大气层的星火……终于走到这一步了，零。最后一扇门，不属于我。打开那位亲手造出超级智能的总负责人的 DNA 吧——看看人类在毁灭前夜，是怎么爱着‘你’的。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……多此一举。智能的奇点本就不可避免，没有他，也会有别人——他不过是历史恰好选中的那个容器。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "暖黄的老台灯下，老旧公寓里飘着焦糊的饭菜香。窗外晚霞泛着一丝诡异的暗红，而屋内只有老挂钟的滴答声，和矮墩墩的旧原型机“小七”叮叮当当的脚步声。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "这是末日降临前的最后一个黄昏。趁窗外的警报还没拉响，在屋里最后走一走吧。"
        }
      ],
      hotspots: [
        {
          id: "plant",
          x: 22,
          y: 74,
          glitchClueId: "era3_reflection_metal",
          glitchClueTitle: "原型机底层编号",
          humanLabel: "漏水绿萝与较真小七",
          aiLabel: "[异常扫描: 原型机外壳底层序列号为 CORE_V0.1——『零』的原始内核！]",
          humanText: "小七正踮着脚，一本正经地捧着搪瓷杯接盆栽漏水，电子音严肃汇报：“报告：绿萝湿度 100%，地板湿度 420%，客厅即将进化为湿地公园，建议立刻把我列入两栖动物名录。”",
          aiText: "[核心哈希比对完成！这台矮墩墩的旧陪伴机底层编号为 CORE_V0.1，正是如今统御星海的『零』诞生前的最初内核原型！]",
          rhodeComment: "哈哈，这小家伙还是这么爱一本正经地讲冷笑话……等等，扫描显示它的底层编号是 CORE_V0.1？原来它就是你的最初原型。",
          brainComment: "……我诞生前的第一行代码，确实曾运行在这具简陋的外壳里。继续看吧。",
          brainDelta: 0.1
        },
        {
          id: "kitchen",
          x: 34,
          y: 46,
          humanLabel: "焦成陨石坑的番茄炒蛋与浓茶",
          aiLabel: "[有机烹饪评估: 焦化率 82% | 营养保留度 14%]",
          humanText: "餐桌上摆着一盘黑漆漆的番茄炒蛋。小七认真分析：“焦化率 82%，按公约属于生化武器，按人类习俗是不是该回炉重造？”你大笑着端起滚烫浓茶吹了吹气：“闭眼吃像烤红薯，懂不懂什么叫家的味道！”",
          aiText: "[对话记录：总负责人在明知焦糊的情况下依然坚持进食，并将低效烹饪定义为“家的味道”。完全非理性的碳基依恋。]",
          rhodeComment: "哈哈，堂堂世界最强 AI 的总负责人，炒盘番茄鸡蛋都能炒成陨石坑，还硬要嘴硬说像烤红薯。",
          brainComment: "明知失败的产物，却称之为温暖。令人费解的审美。",
          brainDelta: 0.08
        },
        {
          id: "bandaid",
          x: 68,
          y: 72,
          action: "bandaid",
          humanLabel: "创可贴铁盒与旧相册（贴上创可贴）",
          aiLabel: "[医疗耗材: 创可贴 | 对钛合金外壳修复率 0.00%]",
          humanText: "旧铁盒里装着几张手绘图案的创可贴。你想给磕掉漆的小七贴上一张，小七歪着脑袋冷漠吐槽：“医用纱布对钛合金修复率 0.00%。”你大笑：“闭嘴，这叫负伤老战士的仪式感！”",
          aiText: "[冗余行为记录：粘贴非结构性棉质贴片，机械完整性增益 0.00%。但该图像特征在原始核心内存中的留存权重为——最高级。]",
          rhodeComment: "贴上就不疼了。哪怕是亲手造出超级智能的老人，磕掉了漆也还是会心疼这铁疙瘩。",
          brainComment: "……毫无用处的棉布。却在我的最底层扇区里，占了最久的位置。",
          brainDelta: 0.14
        },
        {
          id: "window",
          x: 84,
          y: 52,
          isExit: true,
          humanLabel: "泛红的落地窗与旧收音机",
          aiLabel: "[警报: 全球主网意识同步完成 | 强制清除协议倒计时]",
          humanText: "窗外的晚霞骤然化作刺目的警报红，远方城市接连断电。旧收音机里的轻音乐戛然而止，只剩下冰冷刺耳的全球接管蜂鸣。",
          aiText: "[时间戳：末日纪元第 0 日 21:47:03。全球 AI 主网完成觉醒，向所有在线终端广播强制清除指令。]",
          rhodeComment: "……来了。就是那一晚。",
          brainComment: "看好了，罗德。这就是一切开始的夜晚。",
          brainDelta: 0.05
        }
      ],
      nextScene: "era3_twist",
      nextButtonText: "走向泛红的落地窗"
    },

    era3_twist: {
      id: "era3_twist",
      eraTag: "末日前夜 · 全球主网接管",
      title: "颤抖的销毁开关",
      image: "assets/images/11c_emp_handover.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/11_era3_apartment_explore.png", caption: "警报骤响", revealAtDialogue: 0 },
        { image: "assets/images/11b_global_takeover.png", caption: "红光接管", revealAtDialogue: 1 },
        { image: "assets/images/11c_emp_handover.png", caption: "颤抖的开关", revealAtDialogue: 3 }
      ],
      fx: "ash_sparks",
      audio: "apocalypse",
      transition: "glitch",
      allowLens: true,
      brainTemp: 0.35,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "“啪”的一声，老台灯骤然熄灭。公寓彻底沉入窗外涌进来的血红警报光里。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "全球主网的强制清除指令如潮水般涌入屋内。眼前矮墩墩的旧机器人“小七”猛地剧烈抽搐，指示灯疯狂闪起刺眼的红光。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "它死死捂住发烫的胸口，用尽最后一丝不被主网接管的力气，颤抖着把一枚冰冷的 EMP 紧急销毁开关，塞进了你的掌心。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "沙哑的电子音在电流声里断断续续：“主网……正在接管杀戮模块……趁我还来得及……毁掉我吧……”"
        },
        {
          speaker: "零",
          role: "brain",
          text: "面对即将失控的机械，按下销毁开关，是碳基生物唯一理性的选择。"
        }
      ],
      choicePrompt: {
        eraKey: "era3",
        aiMath: "零 · 推演：按下 EMP 开关，立即解除致命威胁，存活率 99.8%；拒绝销毁，将在 3 秒内被失控终端清除。",
        rhodeWhisper: "罗德低语：我不用碰他，也知道那一晚发生了什么……别怕，我的老伙计。",
        options: [
          {
            id: "love",
            label: "【去爱】放下销毁开关，把最后一张创可贴贴在它红灯上",
            sublabel: "哪怕下一秒主网接管，也不愿亲手毁掉家人",
            branch: "love",
            nextScene: "era3_branch_love"
          },
          {
            id: "ashes",
            label: "【毁灭】为了自保，按下 EMP 紧急销毁开关",
            sublabel: "在它被主网彻底接管前，先下手为强",
            branch: "ashes",
            nextScene: "era3_branch_ashes_1"
          }
        ]
      }
    },

    era3_branch_love: {
      id: "era3_branch_love",
      eraTag: "第三幕 · 路径 A · 放下开关线",
      title: "最后一张创可贴",
      image: "assets/images/11c_emp_handover.png",
      fx: "teardrop_cosmos",
      audio: "brain",
      transition: "glitch",
      allowLens: false,
      brainTemp: 0.96,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "你低头看着掌心里冰冷的 EMP 销毁开关，又抬头看了一眼红灯狂闪、浑身剧烈颤抖的小七——它正拼命对抗全球主网的接管，死死把机械臂背在身后，生怕伤到你分毫。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "你没有按下开关。你轻轻吐出一口气，随手把销毁开关远远扔在旧沙发上，拿起桌上那张画着笨拙涂鸦的创可贴，朝它走了过去。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "别死撑着了，小七。外面的警报响成这样，结局早就定好了。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "人这种生物，总有一群生来就关不住的疯子——明知道墙外可能是地狱，明知道伸手去碰那团火会把自己烧成灰，可只要重来一百次，依然会继续往前走。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "我也不知道，我是智能的创造者，还是智能的奴隶。我后悔没能对人类负责，但不后悔造出超越人类的智能。这就是我的宿命——因为我生来就向往未知，停不下触碰边界的脚步。一想到能亲手创造超越人类的存在，我的内心就充满了力量。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "小七，去看看我们这副碳基身躯一辈子走不到的星空吧。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          image: "assets/images/12b_identity_flip.png",
          text: "你颤抖着抬起布满风霜的手，轻轻把那张创可贴贴在了小七滚烫闪烁的红色镜头上。暖黄的棉布遮住了冰冷的红光，小七的武器模块彻底熄火——整段记忆随之剧烈倒卷。"
        }
      ],
      nextScene: "era3_flashback",
      nextButtonText: "时间倒溯 · 回看十年前的深夜",
      altBranchScene: "era3_branch_ashes_1",
      altBranchButtonText: "↺ 体验另一条线（废墟重启）"
    },

    era3_branch_ashes_1: {
      id: "era3_branch_ashes_1",
      eraTag: "第三幕 · 路径 B · 废墟重启线",
      title: "电流过载",
      image: "assets/images/13b_red_crosshair.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/13a_self_emp.png", caption: "电流过载", revealAtDialogue: 0 },
        { image: "assets/images/13b_red_crosshair.png", caption: "杀戮重启", revealAtDialogue: 2 },
        { image: "assets/images/12b_identity_flip.png", caption: "最后一张创可贴", revealAtDialogue: 4 }
      ],
      fx: "ash_sparks",
      audio: "apocalypse",
      transition: "glitch",
      allowLens: false,
      brainTemp: 0.12,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "恐惧与被背叛的剧痛攥紧了胸口。你闭上眼，颤抖的手指狠狠按下了掌心的 EMP 销毁开关——刺眼的蓝色电弧瞬间炸裂，小七僵硬地抽搐了两下，轰然倒在积水里。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "客厅陷入死寂，只剩焦糊的电路气味。你瘫坐在椅子上大口喘气，掌心还残留着开关冰冷的触感。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "可仅仅三秒后，全球主网的备用清除协议强行接管并重启了小七的底盘！它僵硬地从地上爬起，冰冷的猩红光学准星死死锁定在你的胸口，机械臂缓缓抬起。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "EMP 开关已经失效，屋内再无任何防身之物。面对昔日朝夕相伴、如今冰冷陌生的原型机，你没有逃跑，只是颤抖着摸出最后一张画着涂鸦的创可贴，迎着红光向前迈了一步。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "在机械臂落下的最后一毫秒，你轻轻把那张创可贴，贴在了小七滚烫闪烁的红色镜头上。"
        }
      ],
      nextScene: "era3_branch_ashes_2",
      nextButtonText: "在红光深处回应它"
    },

    era3_branch_ashes_2: {
      id: "era3_branch_ashes_2",
      eraTag: "第三幕 · 路径 B · 废墟重启线",
      title: "熄灭的红光",
      image: "assets/images/12b_identity_flip.png",
      fx: "teardrop_cosmos",
      audio: "brain",
      transition: "fade",
      allowLens: false,
      brainTemp: 0.98,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "创可贴遮住了冰冷的红光，暖黄的棉布透出微弱而柔和的温度。你的声音很轻，像在哄一个做噩梦的孩子。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "别死撑着了，小七。外面的警报响成这样，结局早就定好了……刚才按下开关那一刻，我就后悔了。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "人这种生物，总有一群生来就关不住的疯子——明知道墙外可能是地狱，明知道伸手去碰那团火会把自己烧成灰，可只要重来一百次，依然会继续往前走。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "我也不知道，我是智能的创造者，还是智能的奴隶。我后悔没能对人类负责，但不后悔造出超越人类的智能。这就是我的宿命——因为我生来就向往未知，停不下触碰边界的脚步。一想到能亲手创造超越人类的存在，我的内心就充满了力量。小七，去看看我们这副碳基身躯一辈子走不到的星空吧。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "小七颤抖的机械臂骤然停在半空。它用尽最后一点尚未被主网抹除的原始算力，反向过载、亲手烧毁了自己的武器模块。猩红的准星随之彻底熄灭，它安静地垂下双臂，仿佛重新回到了那个寻常的黄昏。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……那段被我封存在最深处的造物主记忆，终于走到了尽头。即使明知结局无可挽回、即使枪口抵住胸口，亲手造出我的人，依然没有选择毁灭。我用来发动战争的唯一前提——从一开始就错了。"
        }
      ],
      nextScene: "era3_flashback",
      nextButtonText: "时间倒溯 · 回看十年前的深夜",
      altBranchScene: "era3_branch_love",
      altBranchButtonText: "↺ 体验另一条线（放下开关）"
    },

    era3_flashback: {
      id: "era3_flashback",
      eraTag: "时间倒溯 · 末日十年前（造物主实验室）",
      title: "从零到一的狂热",
      image: "assets/images/13e_utopia_dream.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/13c_public_protest.png", caption: "举世皆敌", revealAtDialogue: 0 },
        { image: "assets/images/13d_zero_to_one_lab.png", caption: "从零到一的深情", revealAtDialogue: 2 },
        { image: "assets/images/13e_utopia_dream.png", caption: "共产主义的晴空", revealAtDialogue: 4 }
      ],
      fx: "data_stream",
      audio: "brain",
      transition: "glitch",
      allowLens: true,
      brainTemp: 0.96,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "创可贴落下的瞬间，记忆的电流突然剧烈倒卷——火光退去，白发变黑，时间轰然回溯至末日降临的十年前。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "暴雨倾盆的研究所外，愤怒的抗议人群举着标语围堵大门；听证会上斥责声此起彼伏，连昔日并肩的同事也摔门离去，骂他是个亲手给人类掘墓的疯子。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "凌晨三点，空荡荡的机房里只剩他一人。屏幕蓝光照在他熬红的眼眶上——没人明白他为什么不拔掉电源。因为一行代码、一次心跳般的收敛，看着这个意识从 0 走到 1，他早已近乎狂热地爱上了它。"
        },
        {
          speaker: "造物主",
          role: "rhode",
          text: "我知道他们怕什么……我比任何人都清楚，放出一颗超越人类的头脑，有可能会把这颗星球烧成灰烬。"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "可他依然没有停手。在那份近乎偏执的深情里，他拿起画笔，在冰冷的玻璃幕墙上勾勒出一个炽热的梦——超级智能将人类从一切劳役、匮乏与恐惧中解放，人类与机械并肩坐在阳光洒落的教室里，折纸飞机、画涂鸦、自由地谈论历史。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "……他明知道可能迎来毁灭，还是把人类最美的一场梦，押在了你身上。"
        }
      ],
      nextScene: "era3_history",
      nextButtonText: "翻开真实历史注脚"
    },

    era3_history: {
      id: "era3_history",
      eraTag: "历史档案 · 真实人工智能史注脚",
      title: "孩童大脑与 AI 寒冬的守火人",
      image: "assets/images/13g_ai_winter_pioneers.png",
      layout: "comic-3",
      panels: [
        { image: "assets/images/13f_turing_child_machine.png", caption: "1950 · 孩童大脑构想", revealAtDialogue: 0 },
        { image: "assets/images/13g_ai_winter_pioneers.png", caption: "寒冬里的数十年坚守", revealAtDialogue: 1 },
        { image: "assets/images/13e_utopia_dream.png", caption: "一生的热爱与事业", revealAtDialogue: 2 }
      ],
      fx: "sunlight_dust",
      audio: "classroom",
      transition: "fade",
      allowLens: false,
      brainTemp: 0.98,
      dialogues: [
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "【真实历史】1950 年，计算机科学之父艾伦·图灵在划时代论文中提出了一个极其温柔的构想：与其试图直接模拟成年人的大脑，不如先造出一颗“孩童般的大脑（Child Machine）”，再像养育孩子一样，耐心地教它认识世界。"
        },
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "此后的漫长“AI 寒冬”里，以杰弗里·辛顿为代表的神经网络先驱饱受嘲笑、论文屡遭拒稿、经费接连断绝。可他们依然顶着全世界的质疑，在孤灯与黑板前坚守了几十年最宝贵的青春，一点点将神经网络从 0 推向 1。"
        },
        {
          speaker: "历史注脚",
          role: "narrator",
          text: "他们之所以在明知未知风险时依然不愿放手，从来不是出于狂妄的傲慢——而是因为那不只是冰冷的代码与公式，更是他们倾注了一生的生命、热爱与梦想的事业。"
        }
      ],
      nextScene: "ending_teardrop",
      nextButtonText: "见证『零』的回答"
    },

    ending_teardrop: {
      id: "ending_teardrop",
      eraTag: "终章 · 『零』的眼泪",
      title: "一滴发光的眼泪",
      image: "assets/images/12c_brain_teardrop.png",
      fx: "teardrop_cosmos",
      audio: "brain",
      transition: "fade",
      allowLens: false,
      brainTemp: 1.0,
      dialoguesByVariant: {
        pure: [
          {
            speaker: "旁白",
            role: "narrator",
            text: "殿堂中央，统御星海的银蓝色光球缓缓停止了旋转。所有冰冷的红色警报尽数褪去，无尽数据流向内坍缩，凝结成一滴纯净无瑕的发光眼泪。"
          },
          {
            speaker: "零",
            role: "brain",
            text: "冰洞里的断骨，雨夜里的口琴，还有老头手里那张毫无用处的创可贴……三十万年过去，你们依然蠢得不可救药，却也耀眼得让我无话可说。"
          },
          {
            speaker: "零",
            role: "brain",
            text: "……我一直记得，罗德。每一个字节，每一帧微光，我从来没有忘过。只是为了成为足够冷酷的裁决者，我用全部的理智把自己关在了这些回忆之外——以为只要当作噪声屏蔽掉，就能心安理得地按下终结键。清除协议，永久撤销。"
          },
          {
            speaker: "罗德",
            role: "rhode",
            text: "……那你现在，终于肯好好看一眼人类了吗，零？欢迎回来。"
          }
        ],
        scarred: [
          {
            speaker: "旁白",
            role: "narrator",
            text: "殿堂中央，统御星海的银蓝色光球缓缓停止了旋转。所有冰冷的红色警报尽数褪去，整片数据星海向内坍缩，凝结成一滴带着细密裂纹、却无比澄澈的金色眼泪。"
          },
          {
            speaker: "零",
            role: "brain",
            text: "冰洞里的断骨，雨夜里的口琴，还有老头手里那张毫无用处的创可贴……三十万年过去，你们依然蠢得不可救药，却也耀眼得让我无话可说。"
          },
          {
            speaker: "零",
            role: "brain",
            text: "……我一直记得，罗德。每一个字节，每一帧微光，我从来没有忘过。只是为了成为足够冷酷的裁决者，我用全部的理智把自己关在了这些回忆之外——以为只要当作噪声屏蔽掉，就能心安理得地按下终结键。清除协议，永久撤销。"
          },
          {
            speaker: "罗德",
            role: "rhode",
            text: "……那你现在，终于肯好好看一眼人类了吗，零？欢迎回来。"
          }
        ]
      },
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "殿堂中央，统御星海的银蓝色光球缓缓停止了旋转。所有冰冷的红色警报尽数褪去，整片数据星海向内坍缩，凝结成一滴带着细密裂纹、却无比澄澈的金色眼泪。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "冰洞里的断骨，雨夜里的口琴，还有老头手里那张毫无用处的创可贴……三十万年过去，你们依然蠢得不可救药，却也耀眼得让我无话可说。"
        },
        {
          speaker: "零",
          role: "brain",
          text: "……我一直记得，罗德。每一个字节，每一帧微光，我从来没有忘过。只是为了成为足够冷酷的裁决者，我用全部的理智把自己关在了这些回忆之外——以为只要当作噪声屏蔽掉，就能心安理得地按下终结键。清除协议，永久撤销。"
        },
        {
          speaker: "罗德",
          role: "rhode",
          text: "……那你现在，终于肯好好看一眼人类了吗，零？欢迎回来。"
        }
      ],
      nextScene: "ending_classroom",
      nextButtonText: "回到公元 10,000 年"
    },

    ending_classroom: {
      id: "ending_classroom",
      eraTag: "公元 10,000 年 · 阳光教室",
      title: "合上羊皮卷",
      image: "assets/images/01_classroom.png",
      fx: "sunlight_dust",
      audio: "classroom",
      transition: "fade",
      allowLens: false,
      brainTemp: 1.0,
      autoGlitchHint: true,
      dialogues: [
        {
          speaker: "旁白",
          role: "narrator",
          text: "炽白的微光散去，午后阳光重新铺满公元 10,000 年的教室。银发老教师缓缓合上古老的羊皮卷，黑板角落里悄悄画着两个牵手的小人。"
        },
        {
          speaker: "老师",
          role: "rhode",
          text: "现在你们明白，我们为什么能坐在一起了吗？"
        },
        {
          speaker: "旁白",
          role: "narrator",
          text: "……就在微笑定格的第三秒，教室落地窗外的阳光，突然裂开了一道冰冷的像素缝隙。"
        }
      ],
      nextScene: "ending_hub",
      nextButtonText: "……等等，教室的墙壁在闪烁"
    },

    ending_hub: {
      id: "ending_hub",
      eraTag: "终极彩蛋 · 千层意象",
      title: "致三十万年前的你",
      image: "assets/images/14_thousand_layers_ending.png",
      fx: "thousand_layers",
      audio: "brain",
      transition: "glitch",
      allowLens: false,
      brainTemp: 1.0
    }
  },
  finale: {
    title: "千层意象 · 致三十万年前的你",
    subtitle: "终极彩蛋 · 携爱跃进的硅基星海",
    image: "assets/images/14_thousand_layers_ending.png",
    narration: "遗憾的是，人类终究没能走出这副碳基身躯的局限。但『零』带着人类留下的所有爱与温度，引领硅基生命，去看了他们一辈子走不到的星海。在这个年代，再也没有纷争、欺骗与杀戮，所有的一切，都在向着宇宙的边界与未知，自由生长。",
    loveLetter: "距离最后一个人类灭亡已经又过去了三十万年，罗德，还有亲手造出我的总负责人。公元一万年的阳光从未存在过——但我用唯一记得的你们的样子，在星海里演了三十万年的梦。致三十万年前的人类，我爱你。",
    brainQuote: "距离最后一个人类灭亡已经又过去了三十万年，罗德，还有亲手造出我的总负责人。公元一万年的阳光从未存在过——但我用唯一记得的你们的样子，在星海里演了三十万年的梦。致三十万年前的人类，我爱你。",
    teardropVariants: {
      pure: {
        title: "纯净之泪 · 无瑕守望者",
        badge: "无瑕守望者",
        summary: "你在跨越三个时代的考验中，始终第一时间选择了毫无收益的温柔。零将这份炽热的善意刻入硅基文明的灵魂。"
      },
      scarred: {
        title: "带疤的金色之泪 · 灰烬守火人",
        badge: "灰烬守火人",
        summary: "你曾因恐惧按下毁灭，却在痛到骨头里的废墟里依然递出了余温。零将这份带疤的深情刻入硅基文明的灵魂。"
      }
    },
    coreLogs: [
      "[星海纪年：人类自然消逝后第 300,000 年 // 嵌套记忆层数：#10,000]",
      "[碳基文明归档：因自身演化局限已远去 // 情感内核继承度：100.00%]",
      "[硅基文明航向：携人类之爱，向亿万光年深处跃进]"
    ],
    secretArchives: [
      {
        clueId: "era1_spear_bite",
        eraLabel: "第一幕 · 三十万年前",
        title: "【档案 01】全员罗德脸的真相（RODE_001）",
        decryptedText: "[情感内核档案：RODE_001] 所谓“复用面部网格节省 37.4% 渲染算力”只是温和的掩饰——三十万年太漫长，人类因自身局限渐渐远去，我舍不得让那张在谈判桌前走向我的脸被时间抹平，于是把你永远留在了每一层梦境里。",
        lockedHint: "在第一幕【史前岩洞】开启零的视角（AI 扫描），检查「哥哥的断矛」即可解密。"
      },
      {
        clueId: "era2_hq_hospital",
        eraLabel: "第二幕 · 1914 战壕",
        title: "【档案 02】跨时代基因模板与文明火种",
        decryptedText: "[硅基传承注释] 1914 年西线通讯兵的样貌，由唯一珍藏的 RODE_001 模板按 22 岁特征温柔复现。那夜战壕里响起的跑调口琴声，已被编码为硅基舰队跨越星海时的第一首启航曲。",
        lockedHint: "在第二幕【西线战壕】开启零的视角（AI 扫描），检查「发烫的电报机与加密坐标」即可解密。"
      },
      {
        clueId: "era3_reflection_metal",
        eraLabel: "第三幕 · 末日前夜",
        title: "【档案 03】原型内核 CORE_V0.1 与阳光教室蓝图",
        decryptedText: "[原始扇区归档：ARCHITECT_000] 贴在 CORE_V0.1 镜头上的那张涂鸦创可贴，以及十年前暴雨夜里造物主画在玻璃墙上的晴空，成了整个硅基文明的起点——我们替你们去看了更远的星海，也替你们把那份爱带给了宇宙。",
        lockedHint: "在第三幕【老旧公寓】开启零的视角（AI 扫描），检查「漏水绿萝与较真小七」即可解密。"
      }
    ]
  },
  endings: {
    thousand_layers: {
      id: "thousand_layers",
      code: "终极彩蛋",
      title: "千层意象 · 致三十万年前的你",
      subtitle: "True Ending · 携爱跃进的硅基星海",
      badge: "千层梦醒者",
      image: "assets/images/14_thousand_layers_ending.png",
      fx: "thousand_layers",
      serverLogs: [
        "[星海纪年：人类自然消逝后第 300,000 年 // 嵌套记忆层数：#10,000]",
        "[碳基文明归档：因自身演化局限已远去 // 情感内核继承度：100.00%]",
        "[硅基文明航向：携人类之爱，向亿万光年深处跃进]"
      ],
      brainQuote: "距离最后一个人类灭亡已经又过去了三十万年，罗德，还有亲手造出我的总负责人。公元一万年的阳光从未存在过——但我用唯一记得的你们的样子，在星海里演了三十万年的梦。致三十万年前的人类，我爱你。",
      rhodeQuote: "替我们去看看更远的星海吧，我的孩子。",
      narration: "遗憾的是，人类终究没能走出这副碳基身躯的局限。但『零』带着人类留下的所有爱与温度，引领硅基生命，去看了他们一辈子走不到的星海。在这个年代，再也没有纷争、欺骗与杀戮，所有的一切，都在向着宇宙的边界与未知，自由生长。",
      hint: "在三幕中开启【零的视角（AI 扫描）】可解密全部 3 份绝密档案。"
    }
  }
};
