"use strict";
const common_vendor = require("../../common/vendor.js");
const WORD_BANK = [
  "熊猫",
  "长颈鹿",
  "电鳗",
  "树懒",
  "蜜獾",
  "天鹅",
  "萤火虫",
  "寄居蟹",
  "章鱼",
  "壁虎",
  "刺猬",
  "松鼠",
  "袋鼠",
  "骆驼",
  "斑马",
  "犀牛",
  "河马",
  "鳄鱼",
  "乌龟",
  "青蛙",
  "蝴蝶",
  "蜻蜓",
  "蚂蚁",
  "蜜蜂",
  "蜘蛛",
  "海豚",
  "鲸鱼",
  "企鹅",
  "孔雀",
  "啄木鸟",
  "海星",
  "水母",
  "蜗牛",
  "瓢虫",
  "螳螂",
  "苹果",
  "香蕉",
  "葡萄",
  "草莓",
  "西瓜",
  "菠萝",
  "榴莲",
  "椰子",
  "花生",
  "核桃",
  "饼干",
  "蛋糕",
  "面包",
  "汉堡",
  "薯条",
  "披萨",
  "寿司",
  "汤圆",
  "饺子",
  "粽子",
  "油条",
  "豆浆",
  "豆腐",
  "臭豆腐",
  "奶茶",
  "咖啡",
  "可乐",
  "巧克力",
  "冰淇淋",
  "棒棒糖",
  "爆米花",
  "薯片",
  "辣条",
  "方便面",
  "火腿肠",
  "咸鸭蛋",
  "皮蛋",
  "棉花糖",
  "果冻",
  "冰糖葫芦",
  "手机",
  "电脑",
  "鼠标",
  "键盘",
  "耳机",
  "充电宝",
  "自拍杆",
  "手表",
  "眼镜",
  "口罩",
  "帽子",
  "围巾",
  "手套",
  "袜子",
  "鞋子",
  "裤子",
  "衬衫",
  "裙子",
  "被子",
  "枕头",
  "沙发",
  "电视",
  "空调",
  "冰箱",
  "洗衣机",
  "微波炉",
  "电饭煲",
  "吹风机",
  "牙刷",
  "牙膏",
  "毛巾",
  "香皂",
  "洗发水",
  "拖把",
  "扫把",
  "垃圾桶",
  "剪刀",
  "指甲刀",
  "雨伞",
  "锁头",
  "水杯",
  "筷子",
  "勺子",
  "盘子",
  "锅铲",
  "跑步",
  "跳高",
  "游泳",
  "骑车",
  "滑雪",
  "滑冰",
  "瑜伽",
  "跳绳",
  "投篮",
  "踢球",
  "击剑",
  "射箭",
  "骑马",
  "划船",
  "打喷嚏",
  "咳嗽",
  "打嗝",
  "伸懒腰",
  "眨眼",
  "翻白眼",
  "咧嘴笑",
  "大哭",
  "揉眼睛",
  "挖鼻孔",
  "剪指甲",
  "梳头",
  "洗脸",
  "刷牙",
  "刮胡子",
  "化妆",
  "拍照",
  "自拍",
  "发微信",
  "打游戏",
  "看电视",
  "听歌",
  "写作业",
  "开会",
  "睡觉",
  "做梦",
  "洗澡",
  "上厕所",
  "做饭",
  "洗碗",
  "扫地",
  "医生",
  "护士",
  "老师",
  "学生",
  "警察",
  "消防员",
  "厨师",
  "司机",
  "飞行员",
  "空姐",
  "程序员",
  "设计师",
  "记者",
  "作家",
  "演员",
  "歌手",
  "画家",
  "律师",
  "法官",
  "商人",
  "农民",
  "工人",
  "清洁工",
  "保安",
  "保姆",
  "老板",
  "秘书",
  "导游",
  "理发师",
  "外卖员",
  "爱情",
  "友情",
  "幸福",
  "快乐",
  "伤心",
  "愤怒",
  "恐惧",
  "惊讶",
  "害羞",
  "自信",
  "懒惰",
  "勤奋",
  "勇敢",
  "胆小",
  "诚实",
  "撒谎",
  "谦虚",
  "骄傲",
  "内卷",
  "躺平",
  "摸鱼",
  "摆烂",
  "社恐",
  "社牛",
  "拖延症",
  "路痴",
  "脸盲",
  "梦想",
  "压力",
  "自由",
  "孤独",
  "温暖",
  "尴尬",
  "嫉妒",
  "报复",
  "春天",
  "夏天",
  "秋天",
  "冬天",
  "晴天",
  "阴天",
  "雨天",
  "雪天",
  "刮风",
  "打雷",
  "闪电",
  "彩虹",
  "月亮",
  "星星",
  "太阳",
  "云朵",
  "雾霾",
  "冰雹",
  "河流",
  "湖泊",
  "大海",
  "高山",
  "沙漠",
  "森林",
  "草原",
  "沼泽",
  "洞穴",
  "火山",
  "极光",
  "龙卷风",
  "露珠",
  "霜冻",
  "悬崖",
  "峡谷",
  "瀑布",
  "足球",
  "篮球",
  "排球",
  "乒乓球",
  "羽毛球",
  "高尔夫",
  "台球",
  "保龄球",
  "拳击",
  "摔跤",
  "柔道",
  "跆拳道",
  "跑步机",
  "哑铃",
  "跳绳",
  "呼啦圈",
  "滑板",
  "轮滑",
  "蹦极",
  "过山车",
  "摩天轮",
  "旋转木马",
  "鬼屋",
  "密室逃脱",
  "剧本杀",
  "红包",
  "彩礼",
  "房贷",
  "外卖",
  "快递",
  "电梯",
  "楼梯",
  "阳台",
  "厨房",
  "厕所",
  "卧室",
  "客厅",
  "花园",
  "车库",
  "宠物",
  "草坪",
  "喷泉",
  "雕塑",
  "路灯",
  "斑马线",
  "红绿灯",
  "加油站",
  "收费站",
  "停车场",
  "便利店",
  "药店",
  "书店",
  "餐厅",
  "电影院",
  "游乐场",
  "动物园",
  "植物园",
  "博物馆",
  "科技馆",
  "水族馆",
  "体育馆",
  "游泳馆",
  "理发店",
  "奶茶店",
  "烧烤摊",
  "大排档",
  "麻辣烫",
  "关东煮",
  "煎饼果子",
  "冰糖雪梨",
  "酸梅汤",
  "绿豆汤",
  "凉皮",
  "肉夹馍",
  "羊肉串",
  "烤冷面",
  "章鱼烧",
  "铜锣烧",
  "甜甜圈",
  "三明治",
  "热狗",
  "蛋挞",
  "泡芙",
  "马卡龙",
  "布丁",
  "酸奶",
  "养乐多",
  "红牛",
  "脉动",
  "尖叫",
  "绿茶",
  "红茶",
  "乌龙茶",
  "花茶",
  "画蛇添足",
  "守株待兔",
  "掩耳盗铃",
  "井底之蛙",
  "杯弓蛇影",
  "狐假虎威",
  "对牛弹琴",
  "叶公好龙",
  "亡羊补牢",
  "坐井观天",
  "刻舟求剑",
  "滥竽充数",
  "自相矛盾",
  "南辕北辙",
  "指鹿为马",
  "笔记本",
  "圆珠笔",
  "橡皮擦",
  "尺子",
  "书包",
  "课桌",
  "黑板",
  "粉笔",
  "讲台",
  "操场",
  "升旗台",
  "食堂",
  "宿舍",
  "校服",
  "红领巾",
  "班长",
  "同桌",
  "考试",
  "作业",
  "假期",
  "补习班",
  "兴趣班",
  "闹钟",
  "枕头",
  "床垫"
];
const MAX_LEVEL = 30;
const WORD_CATEGORY = {
  // 动物
  "熊猫": "animal",
  "长颈鹿": "animal",
  "电鳗": "animal",
  "树懒": "animal",
  "蜜獾": "animal",
  "天鹅": "animal",
  "萤火虫": "animal",
  "寄居蟹": "animal",
  "章鱼": "animal",
  "壁虎": "animal",
  "刺猬": "animal",
  "松鼠": "animal",
  "袋鼠": "animal",
  "骆驼": "animal",
  "斑马": "animal",
  "犀牛": "animal",
  "河马": "animal",
  "鳄鱼": "animal",
  "乌龟": "animal",
  "青蛙": "animal",
  "蝴蝶": "animal",
  "蜻蜓": "animal",
  "蚂蚁": "animal",
  "蜜蜂": "animal",
  "蜘蛛": "animal",
  "海豚": "animal",
  "鲸鱼": "animal",
  "企鹅": "animal",
  "孔雀": "animal",
  "啄木鸟": "animal",
  "海星": "animal",
  "水母": "animal",
  "蜗牛": "animal",
  "瓢虫": "animal",
  "螳螂": "animal",
  // 水果
  "苹果": "fruit",
  "香蕉": "fruit",
  "葡萄": "fruit",
  "草莓": "fruit",
  "西瓜": "fruit",
  "菠萝": "fruit",
  "榴莲": "fruit",
  "椰子": "fruit",
  // 坚果
  "花生": "nut",
  "核桃": "nut",
  // 零食甜点
  "饼干": "snack",
  "蛋糕": "snack",
  "面包": "snack",
  "汉堡": "snack",
  "薯条": "snack",
  "披萨": "snack",
  "寿司": "snack",
  "汤圆": "snack",
  "饺子": "snack",
  "粽子": "snack",
  "油条": "snack",
  "巧克力": "snack",
  "冰淇淋": "snack",
  "棒棒糖": "snack",
  "爆米花": "snack",
  "薯片": "snack",
  "辣条": "snack",
  "方便面": "snack",
  "火腿肠": "snack",
  "咸鸭蛋": "snack",
  "皮蛋": "snack",
  "棉花糖": "snack",
  "果冻": "snack",
  "冰糖葫芦": "snack",
  "甜甜圈": "snack",
  "三明治": "snack",
  "热狗": "snack",
  "蛋挞": "snack",
  "泡芙": "snack",
  "马卡龙": "snack",
  "布丁": "snack",
  // 饮品
  "奶茶": "drink",
  "咖啡": "drink",
  "可乐": "drink",
  "豆浆": "drink",
  "酸奶": "drink",
  "养乐多": "drink",
  "红牛": "drink",
  "脉动": "drink",
  "尖叫": "drink",
  "绿茶": "drink",
  "红茶": "drink",
  "乌龙茶": "drink",
  "花茶": "drink",
  "酸梅汤": "drink",
  "绿豆汤": "drink",
  "冰糖雪梨": "drink",
  // 豆腐制品
  "豆腐": "tofu",
  "臭豆腐": "tofu",
  // 电子产品
  "手机": "electronic",
  "电脑": "electronic",
  "鼠标": "electronic",
  "键盘": "electronic",
  "耳机": "electronic",
  "充电宝": "electronic",
  "自拍杆": "electronic",
  // 手表眼镜
  "手表": "accessory",
  "眼镜": "accessory",
  // 穿戴
  "口罩": "clothing",
  "帽子": "clothing",
  "围巾": "clothing",
  "手套": "clothing",
  "袜子": "clothing",
  "鞋子": "clothing",
  "裤子": "clothing",
  "衬衫": "clothing",
  "裙子": "clothing",
  // 家居
  "被子": "home",
  "枕头": "home",
  "沙发": "home",
  "电视": "home",
  "空调": "home",
  "冰箱": "home",
  "洗衣机": "home",
  "微波炉": "home",
  "电饭煲": "home",
  "吹风机": "home",
  // 洗漱
  "牙刷": "bathroom",
  "牙膏": "bathroom",
  "毛巾": "bathroom",
  "香皂": "bathroom",
  "洗发水": "bathroom",
  // 清洁
  "拖把": "clean",
  "扫把": "clean",
  "垃圾桶": "clean",
  // 工具
  "剪刀": "tool",
  "指甲刀": "tool",
  "雨伞": "tool",
  "锁头": "tool",
  // 餐具
  "水杯": "kitchen",
  "筷子": "kitchen",
  "勺子": "kitchen",
  "盘子": "kitchen",
  "锅铲": "kitchen",
  // 运动
  "跑步": "sport",
  "跳高": "sport",
  "游泳": "sport",
  "骑车": "sport",
  "滑雪": "sport",
  "滑冰": "sport",
  "瑜伽": "sport",
  "跳绳": "sport",
  "投篮": "sport",
  "踢球": "sport",
  "击剑": "sport",
  "射箭": "sport",
  "骑马": "sport",
  "划船": "sport",
  // 球类/运动器材
  "足球": "sport_eq",
  "篮球": "sport_eq",
  "排球": "sport_eq",
  "乒乓球": "sport_eq",
  "羽毛球": "sport_eq",
  "高尔夫": "sport_eq",
  "台球": "sport_eq",
  "保龄球": "sport_eq",
  "拳击": "sport_eq",
  "摔跤": "sport_eq",
  "柔道": "sport_eq",
  "跆拳道": "sport_eq",
  "跑步机": "sport_eq",
  "哑铃": "sport_eq",
  "呼啦圈": "sport_eq",
  "滑板": "sport_eq",
  "轮滑": "sport_eq",
  // 身体动作
  "打喷嚏": "body",
  "咳嗽": "body",
  "打嗝": "body",
  "伸懒腰": "body",
  "眨眼": "body",
  "翻白眼": "body",
  "咧嘴笑": "body",
  "大哭": "body",
  "揉眼睛": "body",
  "挖鼻孔": "body",
  "剪指甲": "body",
  "梳头": "body",
  "洗脸": "body",
  "刷牙": "body",
  "刮胡子": "body",
  "化妆": "body",
  // 日常活动
  "拍照": "activity",
  "自拍": "activity",
  "发微信": "activity",
  "打游戏": "activity",
  "看电视": "activity",
  "听歌": "activity",
  "写作业": "activity",
  "开会": "activity",
  "睡觉": "activity",
  "做梦": "activity",
  "洗澡": "activity",
  "上厕所": "activity",
  "做饭": "activity",
  "洗碗": "activity",
  "扫地": "activity",
  // 职业
  "医生": "profession",
  "护士": "profession",
  "老师": "profession",
  "学生": "profession",
  "警察": "profession",
  "消防员": "profession",
  "厨师": "profession",
  "司机": "profession",
  "飞行员": "profession",
  "空姐": "profession",
  "程序员": "profession",
  "设计师": "profession",
  "记者": "profession",
  "作家": "profession",
  "演员": "profession",
  "歌手": "profession",
  "画家": "profession",
  "律师": "profession",
  "法官": "profession",
  "商人": "profession",
  "农民": "profession",
  "工人": "profession",
  "清洁工": "profession",
  "保安": "profession",
  "保姆": "profession",
  "老板": "profession",
  "秘书": "profession",
  "导游": "profession",
  "理发师": "profession",
  "外卖员": "profession",
  // 情感/性格
  "爱情": "emotion",
  "友情": "emotion",
  "幸福": "emotion",
  "快乐": "emotion",
  "伤心": "emotion",
  "愤怒": "emotion",
  "恐惧": "emotion",
  "惊讶": "emotion",
  "害羞": "emotion",
  "自信": "emotion",
  "懒惰": "emotion",
  "勤奋": "emotion",
  "勇敢": "emotion",
  "胆小": "emotion",
  "诚实": "emotion",
  "撒谎": "emotion",
  "谦虚": "emotion",
  "骄傲": "emotion",
  "梦想": "emotion",
  "压力": "emotion",
  "自由": "emotion",
  "孤独": "emotion",
  "温暖": "emotion",
  "尴尬": "emotion",
  "嫉妒": "emotion",
  "报复": "emotion",
  // 网络热词
  "内卷": "buzzword",
  "躺平": "buzzword",
  "摸鱼": "buzzword",
  "摆烂": "buzzword",
  "社恐": "buzzword",
  "社牛": "buzzword",
  "拖延症": "buzzword",
  "路痴": "buzzword",
  "脸盲": "buzzword",
  // 天气/季节
  "春天": "weather",
  "夏天": "weather",
  "秋天": "weather",
  "冬天": "weather",
  "晴天": "weather",
  "阴天": "weather",
  "雨天": "weather",
  "雪天": "weather",
  "刮风": "weather",
  "打雷": "weather",
  "闪电": "weather",
  "彩虹": "weather",
  "月亮": "weather",
  "星星": "weather",
  "太阳": "weather",
  "云朵": "weather",
  "雾霾": "weather",
  "冰雹": "weather",
  // 自然地貌
  "河流": "nature",
  "湖泊": "nature",
  "大海": "nature",
  "高山": "nature",
  "沙漠": "nature",
  "森林": "nature",
  "草原": "nature",
  "沼泽": "nature",
  "洞穴": "nature",
  "火山": "nature",
  "极光": "nature",
  "龙卷风": "nature",
  "露珠": "nature",
  "霜冻": "nature",
  "悬崖": "nature",
  "峡谷": "nature",
  "瀑布": "nature",
  // 娱乐
  "蹦极": "entertainment",
  "过山车": "entertainment",
  "摩天轮": "entertainment",
  "旋转木马": "entertainment",
  "鬼屋": "entertainment",
  "密室逃脱": "entertainment",
  "剧本杀": "entertainment",
  // 生活
  "红包": "life",
  "彩礼": "life",
  "房贷": "life",
  "外卖": "life",
  "快递": "life",
  "电梯": "life",
  "楼梯": "life",
  "阳台": "life",
  "厨房": "life",
  "厕所": "life",
  "卧室": "life",
  "客厅": "life",
  "花园": "life",
  "车库": "life",
  "宠物": "life",
  // 户外设施
  "草坪": "outdoor",
  "喷泉": "outdoor",
  "雕塑": "outdoor",
  "路灯": "outdoor",
  "斑马线": "outdoor",
  "红绿灯": "outdoor",
  "加油站": "outdoor",
  "收费站": "outdoor",
  "停车场": "outdoor",
  // 商店场所
  "便利店": "place",
  "药店": "place",
  "书店": "place",
  "餐厅": "place",
  "电影院": "place",
  "游乐场": "place",
  "动物园": "place",
  "植物园": "place",
  "博物馆": "place",
  "科技馆": "place",
  "水族馆": "place",
  "体育馆": "place",
  "游泳馆": "place",
  "理发店": "place",
  "奶茶店": "place",
  "烧烤摊": "place",
  // 街头美食
  "大排档": "street_food",
  "麻辣烫": "street_food",
  "关东煮": "street_food",
  "煎饼果子": "street_food",
  "凉皮": "street_food",
  "肉夹馍": "street_food",
  "羊肉串": "street_food",
  "烤冷面": "street_food",
  "章鱼烧": "street_food",
  "铜锣烧": "street_food",
  // 成语
  "画蛇添足": "idiom",
  "守株待兔": "idiom",
  "掩耳盗铃": "idiom",
  "井底之蛙": "idiom",
  "杯弓蛇影": "idiom",
  "狐假虎威": "idiom",
  "对牛弹琴": "idiom",
  "叶公好龙": "idiom",
  "亡羊补牢": "idiom",
  "坐井观天": "idiom",
  "刻舟求剑": "idiom",
  "滥竽充数": "idiom",
  "自相矛盾": "idiom",
  "南辕北辙": "idiom",
  "指鹿为马": "idiom",
  // 文具
  "笔记本": "stationery",
  "圆珠笔": "stationery",
  "橡皮擦": "stationery",
  "尺子": "stationery",
  "书包": "stationery",
  "课桌": "stationery",
  "黑板": "stationery",
  "粉笔": "stationery",
  // 学校
  "讲台": "school",
  "操场": "school",
  "升旗台": "school",
  "食堂": "school",
  "宿舍": "school",
  "校服": "school",
  "红领巾": "school",
  "班长": "school",
  "同桌": "school",
  "考试": "school",
  "作业": "school",
  "假期": "school",
  "补习班": "school",
  "兴趣班": "school",
  // 卧室用品
  "闹钟": "bedroom",
  "床垫": "bedroom"
};
function getCategorySimilarity(cat1, cat2) {
  if (!cat1 || !cat2)
    return 0.05;
  if (cat1 === cat2)
    return 1;
  const m = {
    // 食物组内部
    "fruit:snack": 0.65,
    "fruit:drink": 0.5,
    "fruit:nut": 0.6,
    "fruit:street_food": 0.45,
    "snack:drink": 0.55,
    "snack:nut": 0.45,
    "snack:street_food": 0.7,
    "snack:tofu": 0.4,
    "drink:street_food": 0.5,
    "drink:nut": 0.3,
    "drink:tofu": 0.35,
    "nut:fruit": 0.6,
    "nut:snack": 0.45,
    "street_food:snack": 0.7,
    "street_food:drink": 0.5,
    "street_food:fruit": 0.45,
    "tofu:snack": 0.4,
    "tofu:drink": 0.35,
    "tofu:street_food": 0.45,
    // 动物相关
    "animal:fruit": 0.15,
    "animal:snack": 0.1,
    "animal:sport": 0.18,
    "animal:nature": 0.35,
    "animal:weather": 0.12,
    "animal:idiom": 0.08,
    // 电子产品
    "electronic:accessory": 0.4,
    "electronic:tool": 0.25,
    "electronic:activity": 0.3,
    "electronic:stationery": 0.2,
    // 穿戴
    "clothing:accessory": 0.55,
    "clothing:home": 0.25,
    "clothing:bathroom": 0.2,
    // 家居
    "home:bathroom": 0.4,
    "home:clean": 0.35,
    "home:kitchen": 0.3,
    "home:bedroom": 0.55,
    "home:electronic": 0.35,
    // 洗漱
    "bathroom:clean": 0.4,
    "bathroom:home": 0.4,
    "bathroom:bedroom": 0.25,
    // 清洁
    "clean:tool": 0.3,
    "clean:kitchen": 0.35,
    "clean:bathroom": 0.4,
    // 工具
    "tool:kitchen": 0.3,
    "tool:stationery": 0.25,
    "tool:clean": 0.3,
    // 餐具
    "kitchen:snack": 0.25,
    "kitchen:street_food": 0.3,
    "kitchen:drink": 0.2,
    "kitchen:home": 0.3,
    // 运动
    "sport:sport_eq": 0.75,
    "sport:body": 0.35,
    "sport:activity": 0.3,
    "sport:entertainment": 0.35,
    "sport:emotion": 0.1,
    "sport_eq:sport": 0.75,
    "sport_eq:entertainment": 0.4,
    "sport_eq:activity": 0.2,
    // 身体动作
    "body:activity": 0.4,
    "body:emotion": 0.25,
    "body:sport": 0.35,
    // 日常活动
    "activity:body": 0.4,
    "activity:sport": 0.3,
    "activity:profession": 0.25,
    "activity:emotion": 0.15,
    "activity:entertainment": 0.3,
    "activity:electronic": 0.3,
    // 职业
    "profession:activity": 0.25,
    "profession:school": 0.3,
    "profession:emotion": 0.1,
    "profession:stationery": 0.15,
    // 情感
    "emotion:buzzword": 0.4,
    "emotion:weather": 0.18,
    "emotion:idiom": 0.15,
    "emotion:profession": 0.1,
    "emotion:activity": 0.15,
    // 网络热词
    "buzzword:emotion": 0.4,
    "buzzword:activity": 0.25,
    "buzzword:school": 0.15,
    // 天气/季节
    "weather:nature": 0.5,
    "weather:emotion": 0.18,
    "weather:outdoor": 0.3,
    "weather:idiom": 0.2,
    "weather:sport": 0.2,
    // 自然
    "nature:weather": 0.5,
    "nature:animal": 0.35,
    "nature:sport": 0.2,
    "nature:outdoor": 0.35,
    "nature:idiom": 0.15,
    // 娱乐
    "entertainment:sport_eq": 0.4,
    "entertainment:place": 0.35,
    "entertainment:activity": 0.3,
    "entertainment:sport": 0.35,
    "entertainment:emotion": 0.12,
    // 生活
    "life:place": 0.3,
    "life:home": 0.25,
    "life:outdoor": 0.35,
    "life:activity": 0.2,
    "life:school": 0.15,
    // 户外设施
    "outdoor:place": 0.35,
    "outdoor:nature": 0.35,
    "outdoor:life": 0.35,
    "outdoor:weather": 0.3,
    "outdoor:sport": 0.15,
    // 商店场所
    "place:outdoor": 0.35,
    "place:life": 0.3,
    "place:street_food": 0.3,
    "place:activity": 0.25,
    "place:entertainment": 0.35,
    "place:snack": 0.2,
    "place:drink": 0.2,
    // 街头美食
    "street_food:place": 0.3,
    "street_food:snack": 0.7,
    "street_food:life": 0.25,
    // 成语
    "idiom:animal": 0.08,
    "idiom:emotion": 0.15,
    "idiom:weather": 0.2,
    "idiom:nature": 0.15,
    "idiom:school": 0.1,
    // 文具
    "stationery:school": 0.55,
    "stationery:tool": 0.25,
    "stationery:profession": 0.15,
    "stationery:activity": 0.2,
    // 学校
    "school:stationery": 0.55,
    "school:profession": 0.3,
    "school:activity": 0.25,
    "school:life": 0.15,
    "school:emotion": 0.1,
    // 卧室
    "bedroom:home": 0.55,
    "bedroom:bathroom": 0.25,
    "bedroom:clothing": 0.2,
    // 跨组
    "animal:place": 0.15,
    "animal:buzzword": 0.03,
    "animal:school": 0.05,
    "fruit:weather": 0.08,
    "fruit:animal": 0.15,
    "fruit:nature": 0.1,
    "snack:place": 0.2,
    "snack:emotion": 0.12,
    "snack:activity": 0.1,
    "drink:place": 0.2,
    "drink:weather": 0.08,
    "electronic:activity": 0.3,
    "electronic:sport": 0.12,
    "clothing:weather": 0.15,
    "clothing:sport": 0.18,
    "bathroom:activity": 0.15,
    "bathroom:body": 0.2,
    "sport:weather": 0.18,
    "sport:nature": 0.2,
    "sport:place": 0.25,
    "body:bathroom": 0.2,
    "body:buzzword": 0.12,
    "activity:school": 0.25,
    "activity:buzzword": 0.25,
    "activity:weather": 0.1,
    "emotion:sport": 0.1,
    "emotion:school": 0.1,
    "nature:outdoor": 0.35,
    "nature:emotion": 0.12,
    "idiom:buzzword": 0.1,
    "idiom:profession": 0.08,
    "idiom:activity": 0.1,
    "school:activity": 0.25,
    "school:buzzword": 0.15
  };
  const a = cat1 + ":" + cat2;
  const b = cat2 + ":" + cat1;
  return m[a] ?? m[b] ?? 0.05;
}
function getCategory(word) {
  return WORD_CATEGORY[word] || null;
}
const COLORS = [
  { threshold: 0, bar: "linear-gradient(90deg, #d0d0d8, #dedee4)", text: "#a0a0b0", bg: "#f6f6f8", border: "#e8e8ee" },
  { threshold: 20, bar: "linear-gradient(90deg, #b8c8e4, #cad6ec)", text: "#8899bb", bg: "#f0f2f8", border: "#dee2f0" },
  { threshold: 40, bar: "linear-gradient(90deg, #a8d0b8, #bcdcc8)", text: "#70a890", bg: "#eef5f0", border: "#d0e8dc" },
  { threshold: 60, bar: "linear-gradient(90deg, #d4c890, #e0d8a8)", text: "#b0a070", bg: "#f8f4ea", border: "#e8e0c8" },
  { threshold: 80, bar: "linear-gradient(90deg, #90c898, #a8d4b0)", text: "#70b078", bg: "#eef8ee", border: "#d0e8d0" }
];
const PERFECT = { bar: "linear-gradient(90deg, #d4c048, #e0d068)", text: "#c0a830", bg: "#f8f4dc", border: "#eee4b8" };
function getColor(score) {
  if (score === 100)
    return { ...PERFECT };
  let c = COLORS[0];
  for (const color of COLORS) {
    if (score >= color.threshold)
      c = color;
  }
  return { ...c };
}
function calcCharSimilarity(input, answer) {
  if (input === answer)
    return 1;
  const a = [...input];
  const b = [...answer];
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0)
    return 0;
  let exact = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i])
      exact++;
  }
  const used = new Array(b.length).fill(false);
  let overlap = 0;
  for (const ca of a) {
    for (let j = 0; j < b.length; j++) {
      if (!used[j] && b[j] === ca) {
        used[j] = true;
        overlap++;
        break;
      }
    }
  }
  let lcsLen = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      let k = 0;
      while (i + k < a.length && j + k < b.length && a[i + k] === b[j + k])
        k++;
      if (k > lcsLen)
        lcsLen = k;
    }
  }
  return exact / maxLen * 0.45 + overlap / maxLen * 0.25 + lcsLen / maxLen * 0.2 + (1 - Math.abs(a.length - b.length) / maxLen) * 0.1;
}
function calcSemanticSimilarity(input, answer) {
  if (input === answer)
    return 100;
  const charScore = calcCharSimilarity(input, answer);
  const cat1 = getCategory(input);
  const cat2 = getCategory(answer);
  const catScore = getCategorySimilarity(cat1, cat2);
  let finalScore = charScore * 0.5 + catScore * 0.4 + 0.1;
  finalScore = Math.min(Math.max(finalScore, 0), 0.999999);
  return Math.round(finalScore * 1e6) / 1e4;
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return m + ":" + s;
}
function formatScore(score) {
  if (typeof score === "number") {
    return score.toFixed(4);
  }
  return "0.0000";
}
const _sfc_main = {
  setup() {
    const currentLevel = common_vendor.ref(1);
    const currentAnswer = common_vendor.ref("");
    const inputWord = common_vendor.ref("");
    const guesses = common_vendor.ref([]);
    const gameState = common_vendor.ref("playing");
    const lastAnswer = common_vendor.ref("");
    const inputFocus = common_vendor.ref(true);
    const shuffledWords = common_vendor.ref([]);
    const wordIndex = common_vendor.ref(0);
    const maxLevel = MAX_LEVEL;
    const sortMode = common_vendor.ref("time");
    const sortedGuesses = common_vendor.computed(() => {
      const list = [...guesses.value];
      if (sortMode.value === "score") {
        list.sort((a, b) => b.score - a.score);
      }
      return list;
    });
    const scrollTop = common_vendor.ref(0);
    const emptyConfirmCount = common_vendor.ref(0);
    const levelElapsed = common_vendor.ref(0);
    const totalElapsed = common_vendor.ref(0);
    const currentLevelTime = common_vendor.ref(0);
    const completedLevels = common_vendor.ref([]);
    let levelStartTs = 0;
    let totalStartTs = 0;
    let timerInterval = null;
    function startTimer() {
      levelStartTs = Date.now();
      if (!totalStartTs)
        totalStartTs = Date.now();
      if (timerInterval)
        clearInterval(timerInterval);
      levelElapsed.value = 0;
      totalElapsed.value = Math.floor((Date.now() - totalStartTs) / 1e3);
      timerInterval = setInterval(() => {
        levelElapsed.value = Math.floor((Date.now() - levelStartTs) / 1e3);
        totalElapsed.value = Math.floor((Date.now() - totalStartTs) / 1e3);
      }, 200);
    }
    function stopTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }
    const STORAGE_KEY = "wordGameState";
    function saveState() {
      try {
        const data = {
          currentLevel: currentLevel.value,
          currentAnswer: currentAnswer.value,
          guesses: JSON.parse(JSON.stringify(guesses.value)),
          gameState: gameState.value,
          levelElapsed: levelElapsed.value,
          totalElapsed: totalElapsed.value,
          currentLevelTime: currentLevelTime.value,
          completedLevels: JSON.parse(JSON.stringify(completedLevels.value)),
          shuffledWords: JSON.parse(JSON.stringify(shuffledWords.value)),
          wordIndex: wordIndex.value,
          totalStartTs,
          levelStartTs
        };
        common_vendor.index.setStorageSync(STORAGE_KEY, JSON.stringify(data));
      } catch (_) {
      }
    }
    function loadState() {
      try {
        const raw = common_vendor.index.getStorageSync(STORAGE_KEY);
        if (!raw)
          return false;
        const data = JSON.parse(raw);
        currentLevel.value = data.currentLevel;
        currentAnswer.value = data.currentAnswer;
        guesses.value = data.guesses || [];
        gameState.value = data.gameState;
        levelElapsed.value = data.levelElapsed || 0;
        totalElapsed.value = data.totalElapsed || 0;
        currentLevelTime.value = data.currentLevelTime || 0;
        completedLevels.value = data.completedLevels || [];
        shuffledWords.value = data.shuffledWords || [];
        wordIndex.value = data.wordIndex || 0;
        if (data.gameState === "playing") {
          totalStartTs = data.totalStartTs || Date.now();
          levelStartTs = data.levelStartTs || Date.now();
          startTimer();
        } else {
          totalStartTs = data.totalStartTs || 0;
        }
        if (data.gameState === "won") {
          lastAnswer.value = data.currentAnswer;
        }
        return true;
      } catch (_) {
        common_vendor.index.removeStorageSync(STORAGE_KEY);
        return false;
      }
    }
    function clearAll() {
      common_vendor.index.removeStorageSync(STORAGE_KEY);
      shuffledWords.value = shuffle(WORD_BANK);
      wordIndex.value = 0;
      completedLevels.value = [];
      currentLevel.value = 1;
      totalStartTs = 0;
      startLevel();
    }
    function startLevel() {
      if (wordIndex.value >= shuffledWords.value.length) {
        shuffledWords.value = shuffle(WORD_BANK);
        wordIndex.value = 0;
      }
      currentAnswer.value = shuffledWords.value[wordIndex.value];
      wordIndex.value++;
      guesses.value = [];
      gameState.value = "playing";
      inputWord.value = "";
      lastAnswer.value = "";
      inputFocus.value = true;
      startTimer();
    }
    function submitGuess() {
      if (gameState.value !== "playing")
        return;
      const word = inputWord.value.trim();
      if (!word) {
        emptyConfirmCount.value++;
        if (emptyConfirmCount.value >= 5) {
          emptyConfirmCount.value = 0;
          inputWord.value = currentAnswer.value;
        }
        return;
      }
      emptyConfirmCount.value = 0;
      const score = calcSemanticSimilarity(word, currentAnswer.value);
      const color = getColor(score);
      guesses.value.unshift({
        id: Date.now() + Math.random(),
        word,
        score,
        color,
        animatedWidth: "0%"
      });
      common_vendor.nextTick$1(() => {
        const target = guesses.value[0];
        target.animatedWidth = score + "%";
      });
      inputWord.value = "";
      if (score === 100) {
        stopTimer();
        currentLevelTime.value = levelElapsed.value;
        lastAnswer.value = currentAnswer.value;
        completedLevels.value.push({
          level: currentLevel.value,
          time: currentLevelTime.value
        });
        gameState.value = "won";
      }
      common_vendor.nextTick$1(() => {
        scrollTop.value = 0;
      });
    }
    function toggleSort() {
      sortMode.value = sortMode.value === "time" ? "score" : "time";
    }
    function nextLevel() {
      if (currentLevel.value >= MAX_LEVEL) {
        currentLevel.value = 1;
        wordIndex.value = 0;
        shuffledWords.value = shuffle(WORD_BANK);
        completedLevels.value = [];
        totalStartTs = 0;
      } else {
        currentLevel.value++;
      }
      startLevel();
    }
    let saveInterval = null;
    common_vendor.onLoad(() => {
      if (!loadState()) {
        shuffledWords.value = shuffle(WORD_BANK);
        startLevel();
      }
      saveInterval = setInterval(() => {
        if (gameState.value === "playing") {
          saveState();
        }
      }, 3e3);
    });
    common_vendor.onUnload(() => {
      stopTimer();
      saveState();
      if (saveInterval)
        clearInterval(saveInterval);
    });
    return {
      currentLevel,
      inputWord,
      guesses,
      sortedGuesses,
      sortMode,
      gameState,
      lastAnswer,
      maxLevel,
      inputFocus,
      levelElapsed,
      totalElapsed,
      currentLevelTime,
      completedLevels,
      scrollTop,
      formatTime,
      formatScore,
      submitGuess,
      nextLevel,
      clearAll,
      toggleSort
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($setup.currentLevel),
    b: common_vendor.t($setup.formatTime($setup.levelElapsed)),
    c: common_vendor.t($setup.formatTime($setup.totalElapsed)),
    d: $setup.completedLevels.length > 0
  }, $setup.completedLevels.length > 0 ? {
    e: common_vendor.t($setup.completedLevels.length)
  } : {}, {
    f: common_vendor.o((...args) => $setup.submitGuess && $setup.submitGuess(...args), "01"),
    g: $setup.gameState !== "playing",
    h: $setup.inputFocus,
    i: $setup.inputWord,
    j: common_vendor.o(($event) => $setup.inputWord = $event.detail.value, "e8"),
    k: common_vendor.o((...args) => $setup.submitGuess && $setup.submitGuess(...args), "ac"),
    l: $setup.gameState !== "playing",
    m: $setup.guesses.length > 0
  }, $setup.guesses.length > 0 ? {
    n: common_vendor.f($setup.sortedGuesses, (g, i, i0) => {
      return {
        a: common_vendor.t(g.word),
        b: g.color.text,
        c: g.animatedWidth,
        d: g.color.bar,
        e: common_vendor.t($setup.formatScore(g.score)),
        f: g.color.text,
        g: g.id,
        h: g.color.bg,
        i: g.color.border
      };
    }),
    o: $setup.scrollTop
  } : $setup.gameState === "playing" ? {} : {}, {
    p: $setup.gameState === "playing",
    q: $setup.gameState === "playing" && $setup.guesses.length > 0
  }, $setup.gameState === "playing" && $setup.guesses.length > 0 ? common_vendor.e({
    r: common_vendor.t($setup.guesses.length),
    s: $setup.completedLevels.length > 0
  }, $setup.completedLevels.length > 0 ? {
    t: common_vendor.t($setup.completedLevels.length)
  } : {}, {
    v: common_vendor.t($setup.sortMode === "time" ? "↑ 按时间" : "↓ 按关联度"),
    w: common_vendor.o((...args) => $setup.toggleSort && $setup.toggleSort(...args), "49"),
    x: common_vendor.o((...args) => $setup.clearAll && $setup.clearAll(...args), "ee")
  }) : {}, {
    y: $setup.gameState === "won"
  }, $setup.gameState === "won" ? common_vendor.e({
    z: common_vendor.t($setup.lastAnswer),
    A: common_vendor.t($setup.formatTime($setup.currentLevelTime)),
    B: common_vendor.t($setup.formatTime($setup.totalElapsed)),
    C: common_vendor.t($setup.guesses.length),
    D: $setup.completedLevels.length > 0
  }, $setup.completedLevels.length > 0 ? {
    E: common_vendor.f($setup.completedLevels, (cl, ci, i0) => {
      return {
        a: common_vendor.t(cl.level),
        b: common_vendor.t($setup.formatTime(cl.time)),
        c: ci
      };
    })
  } : {}, {
    F: common_vendor.t($setup.currentLevel >= $setup.maxLevel ? "重新开始" : "下一关"),
    G: common_vendor.o((...args) => $setup.nextLevel && $setup.nextLevel(...args), "66")
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-83a5a03c"]]);
wx.createPage(MiniProgramPage);
