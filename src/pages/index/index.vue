<template>
	<view class="game-container">
		<!-- 标题区 -->
		<view class="header">
			<text class="title">猜词游戏</text>
			<view class="header-row">
				<view class="level-badge">
					<text>第 </text>
					<text class="level-num">{{ currentLevel }}</text>
					<text> 关</text>
				</view>
			</view>
		</view>

		<!-- 计时器 -->
		<view class="timer-bar">
			<view class="timer-item">
				<text class="icon">⏱</text>
				<text>关卡</text>
				<text class="time">{{ formatTime(levelElapsed) }}</text>
			</view>
			<view class="timer-divider"></view>
			<view class="timer-item">
				<text class="icon">⏰</text>
				<text>总用时</text>
				<text class="time">{{ formatTime(totalElapsed) }}</text>
			</view>
			<block v-if="completedLevels.length > 0">
				<view class="timer-divider"></view>
				<view class="timer-item">
					<text class="icon">✅</text>
					<text>已过</text>
					<text class="time time-small">{{ completedLevels.length }} 关</text>
				</view>
			</block>
		</view>

		<!-- 提示 -->
		<view class="hint">
			<text>输入一个词，猜中系统设定的答案即可过关</text>
		</view>

		<!-- 输入区 -->
		<view class="input-area">
			<input
				class="guess-input"
				v-model="inputWord"
				@confirm="submitGuess"
				placeholder="输入你的猜测..."
				:disabled="gameState !== 'playing'"
				maxlength="20"
				:focus="inputFocus"
			/>
			<button class="guess-btn" @tap="submitGuess" :disabled="gameState !== 'playing'">
				猜测
			</button>
		</view>

		<!-- 猜测列表 -->
		<scroll-view
			class="guesses"
			scroll-y
			v-if="guesses.length > 0"
			:scroll-top="scrollTop"
			scroll-with-animation
		>
			<view
				v-for="(g, i) in sortedGuesses"
				:key="g.id"
				class="guess-item"
				:style="{
					background: g.color.bg,
					borderColor: g.color.border
				}"
			>
				<text class="guess-word" :style="{ color: g.color.text }">
					{{ g.word }}
				</text>
				<view class="guess-bar-wrap">
					<view
						class="guess-bar"
						:style="{
							width: g.animatedWidth,
							background: g.color.bar
						}"
					></view>
				</view>
				<text class="guess-score" :style="{ color: g.color.text }">
					{{ formatScore(g.score) }}%
				</text>
			</view>
		</scroll-view>

		<!-- 空状态 -->
		<view class="empty-state" v-else-if="gameState === 'playing'">
			<text>还没有猜测记录，试试输入上面吧</text>
		</view>

		<!-- 底部栏 -->
		<view class="footer-bar" v-if="gameState === 'playing' && guesses.length > 0">
			<view class="footer-stats">
				<text>已猜测 </text>
				<text class="footer-highlight">{{ guesses.length }}</text>
				<text> 次</text>
			</view>
			<view class="footer-actions">
				<text class="footer-levels" v-if="completedLevels.length > 0">
					已过 {{ completedLevels.length }} 关
				</text>
				<button class="sort-btn" @tap="toggleSort">
					{{ sortMode === 'time' ? '↑ 按时间' : '↓ 按关联度' }}
				</button>
				<button class="reset-btn" @tap="clearAll">重置</button>
			</view>
		</view>

		<!-- 过关弹窗 -->
		<view class="win-overlay" v-if="gameState === 'won'">
			<view class="win-card">
				<text class="win-icon">🎉</text>
				<text class="win-title">恭喜过关！</text>
				<view class="win-answer">
					<text>答案：</text>
					<text class="win-answer-word">{{ lastAnswer }}</text>
				</view>
				<view class="win-time">
					<text>本关用时：</text>
					<text class="win-time-val">{{ formatTime(currentLevelTime) }}</text>
				</view>
				<view class="win-time">
					<text>累计总用时：</text>
					<text class="win-time-val">{{ formatTime(totalElapsed) }}</text>
				</view>
				<view class="win-tries">
					<text>共猜测 </text>
					<text class="win-tries-val">{{ guesses.length }}</text>
					<text> 次</text>
				</view>

				<!-- 历史记录 -->
				<view class="win-history" v-if="completedLevels.length > 0">
					<text class="win-history-title">—— 已过关卡 ——</text>
					<view class="win-history-list">
						<view
							v-for="(cl, ci) in completedLevels"
							:key="ci"
							class="win-history-item"
						>
							<text>第{{ cl.level }}关 </text>
							<text class="win-history-time">{{ formatTime(cl.time) }}</text>
						</view>
					</view>
				</view>

				<button class="win-btn" @tap="nextLevel">
					{{ currentLevel >= maxLevel ? '重新开始' : '下一关' }}
				</button>
			</view>
		</view>
	</view>
</template>

<script>
import { ref, computed, nextTick } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';

// ===================================================================
//  词库（用户指定的词汇列表）
// ===================================================================
const WORD_BANK = [
	"熊猫", "长颈鹿", "电鳗", "树懒", "蜜獾", "天鹅", "萤火虫", "寄居蟹", "章鱼", "壁虎",
	"刺猬", "松鼠", "袋鼠", "骆驼", "斑马", "犀牛", "河马", "鳄鱼", "乌龟", "青蛙",
	"蝴蝶", "蜻蜓", "蚂蚁", "蜜蜂", "蜘蛛", "海豚", "鲸鱼", "企鹅", "孔雀", "啄木鸟",
	"海星", "水母", "蜗牛", "瓢虫", "螳螂", "苹果", "香蕉", "葡萄", "草莓", "西瓜",
	"菠萝", "榴莲", "椰子", "花生", "核桃", "饼干", "蛋糕", "面包", "汉堡", "薯条",
	"披萨", "寿司", "汤圆", "饺子", "粽子", "油条", "豆浆", "豆腐", "臭豆腐", "奶茶",
	"咖啡", "可乐", "巧克力", "冰淇淋", "棒棒糖", "爆米花", "薯片", "辣条", "方便面", "火腿肠",
	"咸鸭蛋", "皮蛋", "棉花糖", "果冻", "冰糖葫芦", "手机", "电脑", "鼠标", "键盘", "耳机",
	"充电宝", "自拍杆", "手表", "眼镜", "口罩", "帽子", "围巾", "手套", "袜子", "鞋子",
	"裤子", "衬衫", "裙子", "被子", "枕头", "沙发", "电视", "空调", "冰箱", "洗衣机",
	"微波炉", "电饭煲", "吹风机", "牙刷", "牙膏", "毛巾", "香皂", "洗发水", "拖把", "扫把",
	"垃圾桶", "剪刀", "指甲刀", "雨伞", "锁头", "水杯", "筷子", "勺子", "盘子", "锅铲",
	"跑步", "跳高", "游泳", "骑车", "滑雪", "滑冰", "瑜伽", "跳绳", "投篮", "踢球",
	"击剑", "射箭", "骑马", "划船", "打喷嚏", "咳嗽", "打嗝", "伸懒腰", "眨眼", "翻白眼",
	"咧嘴笑", "大哭", "揉眼睛", "挖鼻孔", "剪指甲", "梳头", "洗脸", "刷牙", "刮胡子", "化妆",
	"拍照", "自拍", "发微信", "打游戏", "看电视", "听歌", "写作业", "开会", "睡觉", "做梦",
	"洗澡", "上厕所", "做饭", "洗碗", "扫地", "医生", "护士", "老师", "学生", "警察",
	"消防员", "厨师", "司机", "飞行员", "空姐", "程序员", "设计师", "记者", "作家", "演员",
	"歌手", "画家", "律师", "法官", "商人", "农民", "工人", "清洁工", "保安", "保姆",
	"老板", "秘书", "导游", "理发师", "外卖员", "爱情", "友情", "幸福", "快乐", "伤心",
	"愤怒", "恐惧", "惊讶", "害羞", "自信", "懒惰", "勤奋", "勇敢", "胆小", "诚实",
	"撒谎", "谦虚", "骄傲", "内卷", "躺平", "摸鱼", "摆烂", "社恐", "社牛", "拖延症",
	"路痴", "脸盲", "梦想", "压力", "自由", "孤独", "温暖", "尴尬", "嫉妒", "报复",
	"春天", "夏天", "秋天", "冬天", "晴天", "阴天", "雨天", "雪天", "刮风", "打雷",
	"闪电", "彩虹", "月亮", "星星", "太阳", "云朵", "雾霾", "冰雹", "河流", "湖泊",
	"大海", "高山", "沙漠", "森林", "草原", "沼泽", "洞穴", "火山", "极光", "龙卷风",
	"露珠", "霜冻", "悬崖", "峡谷", "瀑布", "足球", "篮球", "排球", "乒乓球", "羽毛球",
	"高尔夫", "台球", "保龄球", "拳击", "摔跤", "柔道", "跆拳道", "跑步机", "哑铃", "跳绳",
	"呼啦圈", "滑板", "轮滑", "蹦极", "过山车", "摩天轮", "旋转木马", "鬼屋", "密室逃脱", "剧本杀",
	"红包", "彩礼", "房贷", "外卖", "快递", "电梯", "楼梯", "阳台", "厨房", "厕所",
	"卧室", "客厅", "花园", "车库", "宠物", "草坪", "喷泉", "雕塑", "路灯", "斑马线",
	"红绿灯", "加油站", "收费站", "停车场", "便利店", "药店", "书店", "餐厅", "电影院", "游乐场",
	"动物园", "植物园", "博物馆", "科技馆", "水族馆", "体育馆", "游泳馆", "理发店", "奶茶店", "烧烤摊",
	"大排档", "麻辣烫", "关东煮", "煎饼果子", "冰糖雪梨", "酸梅汤", "绿豆汤", "凉皮", "肉夹馍", "羊肉串",
	"烤冷面", "章鱼烧", "铜锣烧", "甜甜圈", "三明治", "热狗", "蛋挞", "泡芙", "马卡龙", "布丁",
	"酸奶", "养乐多", "红牛", "脉动", "尖叫", "绿茶", "红茶", "乌龙茶", "花茶", "画蛇添足",
	"守株待兔", "掩耳盗铃", "井底之蛙", "杯弓蛇影", "狐假虎威", "对牛弹琴", "叶公好龙", "亡羊补牢", "坐井观天", "刻舟求剑",
	"滥竽充数", "自相矛盾", "南辕北辙", "指鹿为马", "笔记本", "圆珠笔", "橡皮擦", "尺子", "书包", "课桌",
	"黑板", "粉笔", "讲台", "操场", "升旗台", "食堂", "宿舍", "校服", "红领巾", "班长",
	"同桌", "考试", "作业", "假期", "补习班", "兴趣班", "闹钟", "枕头", "床垫"
];

const MAX_LEVEL = 30;

// ===================================================================
//  分类体系
// ===================================================================
const WORD_CATEGORY = {
	// 动物
	"熊猫":"animal","长颈鹿":"animal","电鳗":"animal","树懒":"animal","蜜獾":"animal",
	"天鹅":"animal","萤火虫":"animal","寄居蟹":"animal","章鱼":"animal","壁虎":"animal",
	"刺猬":"animal","松鼠":"animal","袋鼠":"animal","骆驼":"animal","斑马":"animal",
	"犀牛":"animal","河马":"animal","鳄鱼":"animal","乌龟":"animal","青蛙":"animal",
	"蝴蝶":"animal","蜻蜓":"animal","蚂蚁":"animal","蜜蜂":"animal","蜘蛛":"animal",
	"海豚":"animal","鲸鱼":"animal","企鹅":"animal","孔雀":"animal","啄木鸟":"animal",
	"海星":"animal","水母":"animal","蜗牛":"animal","瓢虫":"animal","螳螂":"animal",
	// 水果
	"苹果":"fruit","香蕉":"fruit","葡萄":"fruit","草莓":"fruit","西瓜":"fruit",
	"菠萝":"fruit","榴莲":"fruit","椰子":"fruit",
	// 坚果
	"花生":"nut","核桃":"nut",
	// 零食甜点
	"饼干":"snack","蛋糕":"snack","面包":"snack","汉堡":"snack","薯条":"snack",
	"披萨":"snack","寿司":"snack","汤圆":"snack","饺子":"snack","粽子":"snack",
	"油条":"snack","巧克力":"snack","冰淇淋":"snack","棒棒糖":"snack","爆米花":"snack",
	"薯片":"snack","辣条":"snack","方便面":"snack","火腿肠":"snack","咸鸭蛋":"snack",
	"皮蛋":"snack","棉花糖":"snack","果冻":"snack","冰糖葫芦":"snack",
	"甜甜圈":"snack","三明治":"snack","热狗":"snack","蛋挞":"snack","泡芙":"snack",
	"马卡龙":"snack","布丁":"snack",
	// 饮品
	"奶茶":"drink","咖啡":"drink","可乐":"drink","豆浆":"drink","酸奶":"drink",
	"养乐多":"drink","红牛":"drink","脉动":"drink","尖叫":"drink",
	"绿茶":"drink","红茶":"drink","乌龙茶":"drink","花茶":"drink",
	"酸梅汤":"drink","绿豆汤":"drink","冰糖雪梨":"drink",
	// 豆腐制品
	"豆腐":"tofu","臭豆腐":"tofu",
	// 电子产品
	"手机":"electronic","电脑":"electronic","鼠标":"electronic","键盘":"electronic",
	"耳机":"electronic","充电宝":"electronic","自拍杆":"electronic",
	// 手表眼镜
	"手表":"accessory","眼镜":"accessory",
	// 穿戴
	"口罩":"clothing","帽子":"clothing","围巾":"clothing","手套":"clothing",
	"袜子":"clothing","鞋子":"clothing","裤子":"clothing","衬衫":"clothing","裙子":"clothing",
	// 家居
	"被子":"home","枕头":"home","沙发":"home","电视":"home","空调":"home",
	"冰箱":"home","洗衣机":"home","微波炉":"home","电饭煲":"home","吹风机":"home",
	// 洗漱
	"牙刷":"bathroom","牙膏":"bathroom","毛巾":"bathroom","香皂":"bathroom","洗发水":"bathroom",
	// 清洁
	"拖把":"clean","扫把":"clean","垃圾桶":"clean",
	// 工具
	"剪刀":"tool","指甲刀":"tool","雨伞":"tool","锁头":"tool",
	// 餐具
	"水杯":"kitchen","筷子":"kitchen","勺子":"kitchen","盘子":"kitchen","锅铲":"kitchen",
	// 运动
	"跑步":"sport","跳高":"sport","游泳":"sport","骑车":"sport","滑雪":"sport",
	"滑冰":"sport","瑜伽":"sport","跳绳":"sport","投篮":"sport","踢球":"sport",
	"击剑":"sport","射箭":"sport","骑马":"sport","划船":"sport",
	// 球类/运动器材
	"足球":"sport_eq","篮球":"sport_eq","排球":"sport_eq","乒乓球":"sport_eq","羽毛球":"sport_eq",
	"高尔夫":"sport_eq","台球":"sport_eq","保龄球":"sport_eq","拳击":"sport_eq","摔跤":"sport_eq",
	"柔道":"sport_eq","跆拳道":"sport_eq","跑步机":"sport_eq","哑铃":"sport_eq",
	"呼啦圈":"sport_eq","滑板":"sport_eq","轮滑":"sport_eq",
	// 身体动作
	"打喷嚏":"body","咳嗽":"body","打嗝":"body","伸懒腰":"body","眨眼":"body",
	"翻白眼":"body","咧嘴笑":"body","大哭":"body","揉眼睛":"body","挖鼻孔":"body",
	"剪指甲":"body","梳头":"body","洗脸":"body","刷牙":"body","刮胡子":"body","化妆":"body",
	// 日常活动
	"拍照":"activity","自拍":"activity","发微信":"activity","打游戏":"activity",
	"看电视":"activity","听歌":"activity","写作业":"activity","开会":"activity",
	"睡觉":"activity","做梦":"activity","洗澡":"activity","上厕所":"activity",
	"做饭":"activity","洗碗":"activity","扫地":"activity",
	// 职业
	"医生":"profession","护士":"profession","老师":"profession","学生":"profession",
	"警察":"profession","消防员":"profession","厨师":"profession","司机":"profession",
	"飞行员":"profession","空姐":"profession","程序员":"profession","设计师":"profession",
	"记者":"profession","作家":"profession","演员":"profession","歌手":"profession",
	"画家":"profession","律师":"profession","法官":"profession","商人":"profession",
	"农民":"profession","工人":"profession","清洁工":"profession","保安":"profession",
	"保姆":"profession","老板":"profession","秘书":"profession","导游":"profession",
	"理发师":"profession","外卖员":"profession",
	// 情感/性格
	"爱情":"emotion","友情":"emotion","幸福":"emotion","快乐":"emotion","伤心":"emotion",
	"愤怒":"emotion","恐惧":"emotion","惊讶":"emotion","害羞":"emotion","自信":"emotion",
	"懒惰":"emotion","勤奋":"emotion","勇敢":"emotion","胆小":"emotion","诚实":"emotion",
	"撒谎":"emotion","谦虚":"emotion","骄傲":"emotion","梦想":"emotion","压力":"emotion",
	"自由":"emotion","孤独":"emotion","温暖":"emotion","尴尬":"emotion","嫉妒":"emotion",
	"报复":"emotion",
	// 网络热词
	"内卷":"buzzword","躺平":"buzzword","摸鱼":"buzzword","摆烂":"buzzword",
	"社恐":"buzzword","社牛":"buzzword","拖延症":"buzzword","路痴":"buzzword","脸盲":"buzzword",
	// 天气/季节
	"春天":"weather","夏天":"weather","秋天":"weather","冬天":"weather",
	"晴天":"weather","阴天":"weather","雨天":"weather","雪天":"weather",
	"刮风":"weather","打雷":"weather","闪电":"weather","彩虹":"weather",
	"月亮":"weather","星星":"weather","太阳":"weather","云朵":"weather",
	"雾霾":"weather","冰雹":"weather",
	// 自然地貌
	"河流":"nature","湖泊":"nature","大海":"nature","高山":"nature","沙漠":"nature",
	"森林":"nature","草原":"nature","沼泽":"nature","洞穴":"nature","火山":"nature",
	"极光":"nature","龙卷风":"nature","露珠":"nature","霜冻":"nature",
	"悬崖":"nature","峡谷":"nature","瀑布":"nature",
	// 娱乐
	"蹦极":"entertainment","过山车":"entertainment","摩天轮":"entertainment",
	"旋转木马":"entertainment","鬼屋":"entertainment","密室逃脱":"entertainment","剧本杀":"entertainment",
	// 生活
	"红包":"life","彩礼":"life","房贷":"life","外卖":"life","快递":"life",
	"电梯":"life","楼梯":"life","阳台":"life","厨房":"life","厕所":"life",
	"卧室":"life","客厅":"life","花园":"life","车库":"life","宠物":"life",
	// 户外设施
	"草坪":"outdoor","喷泉":"outdoor","雕塑":"outdoor","路灯":"outdoor",
	"斑马线":"outdoor","红绿灯":"outdoor","加油站":"outdoor","收费站":"outdoor","停车场":"outdoor",
	// 商店场所
	"便利店":"place","药店":"place","书店":"place","餐厅":"place","电影院":"place",
	"游乐场":"place","动物园":"place","植物园":"place","博物馆":"place","科技馆":"place",
	"水族馆":"place","体育馆":"place","游泳馆":"place","理发店":"place","奶茶店":"place",
	"烧烤摊":"place",
	// 街头美食
	"大排档":"street_food","麻辣烫":"street_food","关东煮":"street_food",
	"煎饼果子":"street_food","凉皮":"street_food","肉夹馍":"street_food",
	"羊肉串":"street_food","烤冷面":"street_food","章鱼烧":"street_food","铜锣烧":"street_food",
	// 成语
	"画蛇添足":"idiom","守株待兔":"idiom","掩耳盗铃":"idiom","井底之蛙":"idiom",
	"杯弓蛇影":"idiom","狐假虎威":"idiom","对牛弹琴":"idiom","叶公好龙":"idiom",
	"亡羊补牢":"idiom","坐井观天":"idiom","刻舟求剑":"idiom","滥竽充数":"idiom",
	"自相矛盾":"idiom","南辕北辙":"idiom","指鹿为马":"idiom",
	// 文具
	"笔记本":"stationery","圆珠笔":"stationery","橡皮擦":"stationery","尺子":"stationery",
	"书包":"stationery","课桌":"stationery","黑板":"stationery","粉笔":"stationery",
	// 学校
	"讲台":"school","操场":"school","升旗台":"school","食堂":"school","宿舍":"school",
	"校服":"school","红领巾":"school","班长":"school","同桌":"school",
	"考试":"school","作业":"school","假期":"school","补习班":"school","兴趣班":"school",
	// 卧室用品
	"闹钟":"bedroom","床垫":"bedroom"
};

// ── 类间相似度矩阵 ──
function getCategorySimilarity(cat1, cat2) {
	if (!cat1 || !cat2) return 0.05;
	if (cat1 === cat2) return 1.0;

	const m = {
		// 食物组内部
		'fruit:snack':0.65, 'fruit:drink':0.50, 'fruit:nut':0.60, 'fruit:street_food':0.45,
		'snack:drink':0.55, 'snack:nut':0.45, 'snack:street_food':0.70, 'snack:tofu':0.40,
		'drink:street_food':0.50, 'drink:nut':0.30, 'drink:tofu':0.35,
		'nut:fruit':0.60, 'nut:snack':0.45,
		'street_food:snack':0.70, 'street_food:drink':0.50, 'street_food:fruit':0.45,
		'tofu:snack':0.40, 'tofu:drink':0.35, 'tofu:street_food':0.45,
		// 动物相关
		'animal:fruit':0.15, 'animal:snack':0.10, 'animal:sport':0.18,
		'animal:nature':0.35, 'animal:weather':0.12, 'animal:idiom':0.08,
		// 电子产品
		'electronic:accessory':0.40, 'electronic:tool':0.25, 'electronic:activity':0.30,
		'electronic:stationery':0.20,
		// 穿戴
		'clothing:accessory':0.55, 'clothing:home':0.25, 'clothing:bathroom':0.20,
		// 家居
		'home:bathroom':0.40, 'home:clean':0.35, 'home:kitchen':0.30, 'home:bedroom':0.55,
		'home:electronic':0.35,
		// 洗漱
		'bathroom:clean':0.40, 'bathroom:home':0.40, 'bathroom:bedroom':0.25,
		// 清洁
		'clean:tool':0.30, 'clean:kitchen':0.35, 'clean:bathroom':0.40,
		// 工具
		'tool:kitchen':0.30, 'tool:stationery':0.25, 'tool:clean':0.30,
		// 餐具
		'kitchen:snack':0.25, 'kitchen:street_food':0.30, 'kitchen:drink':0.20, 'kitchen:home':0.30,
		// 运动
		'sport:sport_eq':0.75, 'sport:body':0.35, 'sport:activity':0.30,
		'sport:entertainment':0.35, 'sport:emotion':0.10,
		'sport_eq:sport':0.75, 'sport_eq:entertainment':0.40, 'sport_eq:activity':0.20,
		// 身体动作
		'body:activity':0.40, 'body:emotion':0.25, 'body:sport':0.35,
		// 日常活动
		'activity:body':0.40, 'activity:sport':0.30, 'activity:profession':0.25,
		'activity:emotion':0.15, 'activity:entertainment':0.30, 'activity:electronic':0.30,
		// 职业
		'profession:activity':0.25, 'profession:school':0.30, 'profession:emotion':0.10,
		'profession:stationery':0.15,
		// 情感
		'emotion:buzzword':0.40, 'emotion:weather':0.18, 'emotion:idiom':0.15,
		'emotion:profession':0.10, 'emotion:activity':0.15,
		// 网络热词
		'buzzword:emotion':0.40, 'buzzword:activity':0.25, 'buzzword:school':0.15,
		// 天气/季节
		'weather:nature':0.50, 'weather:emotion':0.18, 'weather:outdoor':0.30,
		'weather:idiom':0.20, 'weather:sport':0.20,
		// 自然
		'nature:weather':0.50, 'nature:animal':0.35, 'nature:sport':0.20,
		'nature:outdoor':0.35, 'nature:idiom':0.15,
		// 娱乐
		'entertainment:sport_eq':0.40, 'entertainment:place':0.35, 'entertainment:activity':0.30,
		'entertainment:sport':0.35, 'entertainment:emotion':0.12,
		// 生活
		'life:place':0.30, 'life:home':0.25, 'life:outdoor':0.35, 'life:activity':0.20,
		'life:school':0.15,
		// 户外设施
		'outdoor:place':0.35, 'outdoor:nature':0.35, 'outdoor:life':0.35,
		'outdoor:weather':0.30, 'outdoor:sport':0.15,
		// 商店场所
		'place:outdoor':0.35, 'place:life':0.30, 'place:street_food':0.30,
		'place:activity':0.25, 'place:entertainment':0.35, 'place:snack':0.20, 'place:drink':0.20,
		// 街头美食
		'street_food:place':0.30, 'street_food:snack':0.70, 'street_food:life':0.25,
		// 成语
		'idiom:animal':0.08, 'idiom:emotion':0.15, 'idiom:weather':0.20, 'idiom:nature':0.15,
		'idiom:school':0.10,
		// 文具
		'stationery:school':0.55, 'stationery:tool':0.25, 'stationery:profession':0.15,
		'stationery:activity':0.20,
		// 学校
		'school:stationery':0.55, 'school:profession':0.30, 'school:activity':0.25,
		'school:life':0.15, 'school:emotion':0.10,
		// 卧室
		'bedroom:home':0.55, 'bedroom:bathroom':0.25, 'bedroom:clothing':0.20,
		// 跨组
		'animal:place':0.15, 'animal:buzzword':0.03, 'animal:school':0.05,
		'fruit:weather':0.08, 'fruit:animal':0.15, 'fruit:nature':0.10,
		'snack:place':0.20, 'snack:emotion':0.12, 'snack:activity':0.10,
		'drink:place':0.20, 'drink:weather':0.08,
		'electronic:activity':0.30, 'electronic:sport':0.12,
		'clothing:weather':0.15, 'clothing:sport':0.18,
		'bathroom:activity':0.15, 'bathroom:body':0.20,
		'sport:weather':0.18, 'sport:nature':0.20, 'sport:place':0.25,
		'body:bathroom':0.20, 'body:buzzword':0.12,
		'activity:school':0.25, 'activity:buzzword':0.25, 'activity:weather':0.10,
		'emotion:sport':0.10, 'emotion:school':0.10,
		'nature:outdoor':0.35, 'nature:emotion':0.12,
		'idiom:buzzword':0.10, 'idiom:profession':0.08, 'idiom:activity':0.10,
		'school:activity':0.25, 'school:buzzword':0.15,
	};

	const a = cat1 + ':' + cat2;
	const b = cat2 + ':' + cat1;
	return m[a] ?? m[b] ?? 0.05;
}

function getCategory(word) {
	return WORD_CATEGORY[word] || null;
}

// -------------------------------------------------------------------
//  颜色系统（浅色主题 · 低饱和度）
// -------------------------------------------------------------------
const COLORS = [
	{ threshold: 0,  bar: 'linear-gradient(90deg, #d0d0d8, #dedee4)', text: '#a0a0b0', bg: '#f6f6f8', border: '#e8e8ee' },
	{ threshold: 20, bar: 'linear-gradient(90deg, #b8c8e4, #cad6ec)', text: '#8899bb', bg: '#f0f2f8', border: '#dee2f0' },
	{ threshold: 40, bar: 'linear-gradient(90deg, #a8d0b8, #bcdcc8)', text: '#70a890', bg: '#eef5f0', border: '#d0e8dc' },
	{ threshold: 60, bar: 'linear-gradient(90deg, #d4c890, #e0d8a8)', text: '#b0a070', bg: '#f8f4ea', border: '#e8e0c8' },
	{ threshold: 80, bar: 'linear-gradient(90deg, #90c898, #a8d4b0)', text: '#70b078', bg: '#eef8ee', border: '#d0e8d0' },
];
const PERFECT = { bar: 'linear-gradient(90deg, #d4c048, #e0d068)', text: '#c0a830', bg: '#f8f4dc', border: '#eee4b8' };

function getColor(score) {
	if (score === 100) return { ...PERFECT };
	let c = COLORS[0];
	for (const color of COLORS) {
		if (score >= color.threshold) c = color;
	}
	return { ...c };
}

// ===================================================================
//  综合语义关联度算法
// ===================================================================
function calcCharSimilarity(input, answer) {
	if (input === answer) return 1.0;

	const a = [...input];
	const b = [...answer];
	const maxLen = Math.max(a.length, b.length);
	if (maxLen === 0) return 0;

	let exact = 0;
	for (let i = 0; i < Math.min(a.length, b.length); i++) {
		if (a[i] === b[i]) exact++;
	}

	const used = new Array(b.length).fill(false);
	let overlap = 0;
	for (const ca of a) {
		for (let j = 0; j < b.length; j++) {
			if (!used[j] && b[j] === ca) { used[j] = true; overlap++; break; }
		}
	}

	let lcsLen = 0;
	for (let i = 0; i < a.length; i++) {
		for (let j = 0; j < b.length; j++) {
			let k = 0;
			while (i + k < a.length && j + k < b.length && a[i + k] === b[j + k]) k++;
			if (k > lcsLen) lcsLen = k;
		}
	}

	return (
		(exact / maxLen) * 0.45 +
		(overlap / maxLen) * 0.25 +
		(lcsLen / maxLen) * 0.20 +
		(1 - Math.abs(a.length - b.length) / maxLen) * 0.10
	);
}

function calcSemanticSimilarity(input, answer) {
	if (input === answer) return 100;

	const charScore = calcCharSimilarity(input, answer);

	const cat1 = getCategory(input);
	const cat2 = getCategory(answer);
	const catScore = getCategorySimilarity(cat1, cat2);

	// 加权融合
	let finalScore = charScore * 0.50 + catScore * 0.40 + 0.10;

	// 归一化到 0-99.9999 区间
	finalScore = Math.min(Math.max(finalScore, 0), 0.999999);
	return Math.round(finalScore * 1000000) / 10000;
}

// ─── 工具函数 ────────────────────────────────
function shuffle(arr) {
	const a = [...arr];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

function formatTime(seconds) {
	const m = String(Math.floor(seconds / 60)).padStart(2, '0');
	const s = String(seconds % 60).padStart(2, '0');
	return m + ':' + s;
}

function formatScore(score) {
	if (typeof score === 'number') {
		return score.toFixed(4);
	}
	return '0.0000';
}

// ─── Vue 组件 ─────────────────────────────────
export default {
	setup() {
		const currentLevel = ref(1);
		const currentAnswer = ref('');
		const inputWord = ref('');
		const guesses = ref([]);
		const gameState = ref('playing');
		const lastAnswer = ref('');
		const inputFocus = ref(true);

		const shuffledWords = ref([]);
		const wordIndex = ref(0);
		const maxLevel = MAX_LEVEL;

		// 排序模式
		const sortMode = ref('time');
		const sortedGuesses = computed(() => {
			const list = [...guesses.value];
			if (sortMode.value === 'score') {
				list.sort((a, b) => b.score - a.score);
			}
			return list;
		});

		// 滚动控制
		const scrollTop = ref(0);

		// 连按回车彩蛋
		const emptyConfirmCount = ref(0);

		// 计时
		const levelElapsed = ref(0);
		const totalElapsed = ref(0);
		const currentLevelTime = ref(0);
		const completedLevels = ref([]);

		let levelStartTs = 0;
		let totalStartTs = 0;
		let timerInterval = null;

		function startTimer() {
			levelStartTs = Date.now();
			if (!totalStartTs) totalStartTs = Date.now();
			if (timerInterval) clearInterval(timerInterval);
			levelElapsed.value = 0;
			totalElapsed.value = Math.floor((Date.now() - totalStartTs) / 1000);
			timerInterval = setInterval(() => {
				levelElapsed.value = Math.floor((Date.now() - levelStartTs) / 1000);
				totalElapsed.value = Math.floor((Date.now() - totalStartTs) / 1000);
			}, 200);
		}

		function stopTimer() {
			if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
		}

		// ── 本地缓存（uni-app） ──
		const STORAGE_KEY = 'wordGameState';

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
					levelStartTs,
				};
				uni.setStorageSync(STORAGE_KEY, JSON.stringify(data));
			} catch (_) { /* 缓存空间不足时忽略 */ }
		}

		function loadState() {
			try {
				const raw = uni.getStorageSync(STORAGE_KEY);
				if (!raw) return false;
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

				if (data.gameState === 'playing') {
					totalStartTs = data.totalStartTs || Date.now();
					levelStartTs = data.levelStartTs || Date.now();
					startTimer();
				} else {
					totalStartTs = data.totalStartTs || 0;
				}
				if (data.gameState === 'won') {
					lastAnswer.value = data.currentAnswer;
				}
				return true;
			} catch (_) {
				uni.removeStorageSync(STORAGE_KEY);
				return false;
			}
		}

		function clearAll() {
			uni.removeStorageSync(STORAGE_KEY);
			shuffledWords.value = shuffle(WORD_BANK);
			wordIndex.value = 0;
			completedLevels.value = [];
			currentLevel.value = 1;
			totalStartTs = 0;
			startLevel();
		}

		// ── 开始新一关 ──
		function startLevel() {
			if (wordIndex.value >= shuffledWords.value.length) {
				shuffledWords.value = shuffle(WORD_BANK);
				wordIndex.value = 0;
			}
			currentAnswer.value = shuffledWords.value[wordIndex.value];
			wordIndex.value++;
			guesses.value = [];
			gameState.value = 'playing';
			inputWord.value = '';
			lastAnswer.value = '';
			inputFocus.value = true;
			startTimer();
		}

		// ── 提交猜测 ──
		function submitGuess() {
			if (gameState.value !== 'playing') return;
			const word = inputWord.value.trim();

			// 连按 5 次确认 → 展示答案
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
				animatedWidth: '0%',
			});

			nextTick(() => {
				const target = guesses.value[0];
				target.animatedWidth = score + '%';
			});

			inputWord.value = '';

			if (score === 100) {
				stopTimer();
				currentLevelTime.value = levelElapsed.value;
				lastAnswer.value = currentAnswer.value;
				completedLevels.value.push({
					level: currentLevel.value,
					time: currentLevelTime.value,
				});
				gameState.value = 'won';
			}

			// 滚动到顶部
			nextTick(() => {
				scrollTop.value = 0;
			});
		}

		// ── 排序切换 ──
		function toggleSort() {
			sortMode.value = sortMode.value === 'time' ? 'score' : 'time';
		}

		// ── 下一关 ──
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

		// ── 生命周期 ──
		let saveInterval = null;

		onLoad(() => {
			if (!loadState()) {
				shuffledWords.value = shuffle(WORD_BANK);
				startLevel();
			}
			// 定时保存
			saveInterval = setInterval(() => {
				if (gameState.value === 'playing') {
					saveState();
				}
			}, 3000);
		});

		onUnload(() => {
			stopTimer();
			saveState();
			if (saveInterval) clearInterval(saveInterval);
		});

		return {
			currentLevel, inputWord, guesses, sortedGuesses, sortMode, gameState,
			lastAnswer, maxLevel, inputFocus,
			levelElapsed, totalElapsed, currentLevelTime, completedLevels,
			scrollTop,
			formatTime, formatScore, submitGuess, nextLevel, clearAll, toggleSort,
		};
	},
};
</script>

<style scoped>
/* ====== 游戏容器 ====== */
.game-container {
	position: relative;
	padding: 60rpx 40rpx 50rpx;
	min-height: 100vh;
	background: linear-gradient(135deg, #f0eee6 0%, #e8e4dc 50%, #f2efe8 100%);
}

/* ====== 标题区 ====== */
.header {
	text-align: center;
	margin-bottom: 30rpx;
}
.title {
	font-size: 48rpx;
	font-weight: 600;
	color: rgba(0, 0, 0, 0.8);
	letter-spacing: 12rpx;
	display: block;
	margin-bottom: 16rpx;
}
.header-row {
	display: flex;
	align-items: center;
	justify-content: center;
}
.level-badge {
	display: inline-flex;
	align-items: center;
	gap: 8rpx;
	font-size: 26rpx;
	color: rgba(0, 0, 0, 0.4);
	background: rgba(0, 0, 0, 0.03);
	padding: 10rpx 36rpx;
	border-radius: 40rpx;
	border: 1px solid rgba(0, 0, 0, 0.05);
	letter-spacing: 2rpx;
}
.level-num {
	color: rgba(0, 0, 0, 0.7);
	font-weight: 500;
}

/* ====== 计时器 ====== */
.timer-bar {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 30rpx;
	margin-bottom: 30rpx;
	padding: 12rpx 0;
}
.timer-item {
	display: flex;
	align-items: center;
	gap: 8rpx;
	font-size: 24rpx;
	color: rgba(0, 0, 0, 0.4);
	letter-spacing: 1rpx;
}
.icon {
	font-size: 28rpx;
	opacity: 0.5;
}
.time {
	font-size: 30rpx;
	font-weight: 500;
	color: rgba(0, 0, 0, 0.65);
	min-width: 100rpx;
	text-align: center;
}
.time-small {
	font-size: 26rpx;
	min-width: auto;
	color: rgba(0, 0, 0, 0.45);
}
.timer-divider {
	width: 2rpx;
	height: 36rpx;
	background: rgba(0, 0, 0, 0.08);
}

/* ====== 提示 ====== */
.hint {
	text-align: center;
	font-size: 26rpx;
	color: rgba(0, 0, 0, 0.3);
	margin-bottom: 40rpx;
	letter-spacing: 1rpx;
}

/* ====== 输入区 ====== */
.input-area {
	display: flex;
	gap: 16rpx;
	margin-bottom: 44rpx;
}
.guess-input {
	flex: 1;
	padding: 24rpx 32rpx;
	font-size: 36rpx;
	background: rgba(0, 0, 0, 0.03);
	border: 1px solid rgba(0, 0, 0, 0.08);
	border-radius: 24rpx;
	color: rgba(0, 0, 0, 0.8);
	letter-spacing: 4rpx;
}
.guess-btn {
	padding: 24rpx 48rpx;
	font-size: 30rpx;
	background: rgba(0, 0, 0, 0.04);
	border: 1px solid rgba(0, 0, 0, 0.08);
	border-radius: 24rpx;
	color: rgba(0, 0, 0, 0.55);
	letter-spacing: 6rpx;
	white-space: nowrap;
	line-height: 1;
}
.guess-btn::after {
	border: none;
}

/* ====== 猜测列表 ====== */
.guesses {
	max-height: 560rpx;
	margin-bottom: 20rpx;
	padding-right: 8rpx;
}
.guess-item {
	display: flex;
	align-items: center;
	gap: 24rpx;
	padding: 24rpx 28rpx;
	margin-bottom: 14rpx;
	border-radius: 24rpx;
	border: 1px solid rgba(0, 0, 0, 0.04);
	background: rgba(0, 0, 0, 0.01);
	transition: all 0.3s ease;
	animation: fadeSlideIn 0.4s ease both;
}
@keyframes fadeSlideIn {
	0% {
		opacity: 0;
		transform: translateY(24rpx);
	}
	100% {
		opacity: 1;
		transform: translateY(0);
	}
}
.guess-word {
	font-size: 34rpx;
	font-weight: 500;
	min-width: 120rpx;
	letter-spacing: 4rpx;
}
.guess-bar-wrap {
	flex: 1;
	height: 18rpx;
	background: rgba(0, 0, 0, 0.04);
	border-radius: 9rpx;
	overflow: hidden;
	position: relative;
}
.guess-bar {
	height: 100%;
	border-radius: 9rpx;
	transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.guess-score {
	font-size: 26rpx;
	font-weight: 500;
	min-width: 100rpx;
	text-align: right;
	letter-spacing: 1rpx;
}

/* ====== 空状态 ====== */
.empty-state {
	text-align: center;
	padding: 80rpx 0 60rpx;
	color: rgba(0, 0, 0, 0.13);
	font-size: 28rpx;
	letter-spacing: 2rpx;
}

/* ====== 底部栏 ====== */
.footer-bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 16rpx;
}
.footer-stats {
	font-size: 24rpx;
	color: rgba(0, 0, 0, 0.25);
	letter-spacing: 1rpx;
}
.footer-highlight {
	color: rgba(0, 0, 0, 0.45);
}
.footer-actions {
	display: flex;
	align-items: center;
	gap: 12rpx;
	flex-wrap: wrap;
}
.footer-levels {
	font-size: 22rpx;
	color: rgba(0, 0, 0, 0.2);
	letter-spacing: 0.5rpx;
}
.sort-btn, .reset-btn {
	font-size: 22rpx;
	padding: 6rpx 20rpx;
	border-radius: 16rpx;
	background: rgba(0, 0, 0, 0.02);
	color: rgba(0, 0, 0, 0.35);
	border: 1px solid rgba(0, 0, 0, 0.06);
	letter-spacing: 1rpx;
	line-height: 1.4;
}
.sort-btn::after, .reset-btn::after {
	border: none;
}

/* ====== 过关弹窗 ====== */
.win-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(255, 255, 255, 0.7);
	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);
	display: flex;
	align-items: center;
	justify-content: center;
	animation: fadeIn 0.4s ease;
	z-index: 100;
}
@keyframes fadeIn {
	0% { opacity: 0; }
	100% { opacity: 1; }
}
.win-card {
	text-align: center;
	padding: 60rpx 70rpx;
	background: rgba(255, 255, 255, 0.85);
	backdrop-filter: blur(16px);
	-webkit-backdrop-filter: blur(16px);
	border: 1px solid rgba(255, 255, 255, 0.5);
	border-radius: 40rpx;
	box-shadow: 0 32rpx 96rpx rgba(0, 0, 0, 0.06);
	animation: winPop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
	max-width: 640rpx;
	width: 85%;
}
@keyframes winPop {
	0% {
		opacity: 0;
		transform: scale(0.88) translateY(40rpx);
	}
	100% {
		opacity: 1;
		transform: scale(1) translateY(0);
	}
}
.win-icon {
	font-size: 80rpx;
	margin-bottom: 16rpx;
	display: block;
}
.win-title {
	font-size: 44rpx;
	font-weight: 600;
	color: rgba(0, 0, 0, 0.8);
	margin-bottom: 8rpx;
	letter-spacing: 6rpx;
	display: block;
}
.win-answer {
	font-size: 28rpx;
	color: rgba(0, 0, 0, 0.4);
	margin-bottom: 8rpx;
}
.win-answer-word {
	color: rgba(190, 168, 60, 0.9);
	font-weight: 500;
	letter-spacing: 6rpx;
	font-size: 34rpx;
}
.win-time {
	font-size: 24rpx;
	color: rgba(0, 0, 0, 0.35);
	margin-bottom: 4rpx;
}
.win-time-val {
	color: rgba(0, 0, 0, 0.55);
	font-weight: 500;
}
.win-tries {
	font-size: 24rpx;
	color: rgba(0, 0, 0, 0.35);
	margin-bottom: 12rpx;
}
.win-tries-val {
	color: rgba(0, 0, 0, 0.55);
	font-weight: 500;
}

/* ── 历史记录 ── */
.win-history {
	margin: 28rpx 0 36rpx;
	text-align: left;
}
.win-history-title {
	font-size: 22rpx;
	color: rgba(0, 0, 0, 0.25);
	letter-spacing: 2rpx;
	margin-bottom: 16rpx;
	text-align: center;
	display: block;
}
.win-history-list {
	display: flex;
	flex-wrap: wrap;
	gap: 12rpx;
	justify-content: center;
}
.win-history-item {
	font-size: 22rpx;
	padding: 6rpx 20rpx;
	border-radius: 16rpx;
	background: rgba(0, 0, 0, 0.02);
	border: 1px solid rgba(0, 0, 0, 0.04);
	color: rgba(0, 0, 0, 0.4);
	letter-spacing: 0.5rpx;
}
.win-history-time {
	font-weight: 500;
	color: rgba(0, 0, 0, 0.55);
}

.win-btn {
	padding: 20rpx 70rpx;
	font-size: 30rpx;
	background: rgba(0, 0, 0, 0.04);
	border: 1px solid rgba(0, 0, 0, 0.08);
	border-radius: 22rpx;
	color: rgba(0, 0, 0, 0.55);
	letter-spacing: 6rpx;
}
.win-btn::after {
	border: none;
}
</style>
