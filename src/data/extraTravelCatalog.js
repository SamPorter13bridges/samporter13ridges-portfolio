export const createPhotoSpecs = (fileId, keywords, overrides = {}) => ({
  camera: '待填写',
  lens: '待填写',
  focalLength: '待填写',
  shutter: '待填写',
  aperture: '待填写',
  iso: '待填写',
  fileId,
  keywords,
  ...overrides
});

export const extraTravelCatalog = [
  {
    id: '32',
    file: 'DSC02459.jpg',
    width: 6048,
    height: 3910,
    title: '悉尼港晨色',
    meta: 'Sydney / Harbour Morning',
    location: '澳大利亚 悉尼',
    story: '清晨的港湾会把城市边缘压得很安静，光线不强，但层次很清楚。',
    specs: createPhotoSpecs('DSC02459', '海港 / 清晨 / 悉尼', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '34mm',
      shutter: '1/160s',
      aperture: 'f/10',
      iso: '100'
    })
  },
  {
    id: '33',
    file: 'DSC02507.jpg',
    width: 3944,
    height: 7008,
    title: '海港纵深',
    meta: 'Sydney / Vertical Harbour',
    location: '澳大利亚 悉尼',
    story: '竖构图会把海港和城市压成一条很长的呼吸线，画面更像是从高处慢慢看下去。',
    specs: createPhotoSpecs('DSC02507', '海港 / 纵深 / 悉尼', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '85mm',
      shutter: '1/200s',
      aperture: 'f/4.5',
      iso: '100'
    })
  },
  {
    id: '34',
    file: 'DSC02515.jpg',
    width: 6856,
    height: 3858,
    title: '悉尼天际',
    meta: 'Sydney / Skyline Study',
    location: '澳大利亚 悉尼',
    story: '这张更偏天际线和水面关系，建筑没有完全抢走注意力，反而让空气感留了下来。',
    specs: createPhotoSpecs('DSC02515', '天际线 / 城市 / 悉尼', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '54mm',
      shutter: '1/100s',
      aperture: 'f/7.1',
      iso: '100'
    })
  },
  {
    id: '35',
    file: 'DSC02682-3.JPG',
    width: 6238,
    height: 3509,
    title: '维港夜色',
    meta: 'Hong Kong / Harbour Night',
    location: '中国 香港',
    story: '夜里的香港很适合用高反差去看，光点和楼群会把港口压成非常紧的节奏。',
    specs: createPhotoSpecs('DSC02682-3', '香港 / 夜景 / 港湾', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '32mm',
      shutter: '1/100s',
      aperture: 'f/4',
      iso: '12800'
    })
  },
  {
    id: '36',
    file: 'DSC02740.jpg',
    width: 3934,
    height: 6991,
    title: '楼缝看海',
    meta: 'Hong Kong / Urban Corridor',
    location: '中国 香港',
    story: '高楼之间露出来的一点海面，会让城市看起来更密，也更像一次偶然的发现。',
    specs: createPhotoSpecs('DSC02740', '香港 / 楼缝 / 海面', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '115mm',
      shutter: '1/320s',
      aperture: 'f/5.6',
      iso: '100'
    })
  },
  {
    id: '37',
    file: 'DSC03045.jpg',
    width: 3944,
    height: 7008,
    title: '雪岭竖景',
    meta: 'Altay / Winter Ridge',
    location: '中国 新疆 阿勒泰',
    story: '阿勒泰这组照片里，我更在意雪线如何把山体和天空分开，画面会非常冷静。',
    specs: createPhotoSpecs('DSC03045', '阿勒泰 / 雪岭 / 冬季', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '70mm',
      shutter: '1/200s',
      aperture: 'f/10',
      iso: '100'
    })
  },
  {
    id: '38',
    file: 'DSC03089.jpg',
    width: 7008,
    height: 3944,
    title: '夜幕村落',
    meta: 'Altay / Blue Village',
    location: '中国 新疆 阿勒泰',
    story: '入夜后的村落会把蓝调时刻拉得很长，灯光和雪面之间有很柔和的反差。',
    specs: createPhotoSpecs('DSC03089', '阿勒泰 / 村落 / 夜色', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '82mm',
      shutter: '1/160s',
      aperture: 'f/2.8',
      iso: '6400'
    })
  },
  {
    id: '39',
    file: 'DSC03104.jpg',
    width: 7008,
    height: 3944,
    title: '雪村远望',
    meta: 'Altay / Winter Settlement',
    location: '中国 新疆 阿勒泰',
    story: '这张更像从远处整理村落的秩序，雪地和屋顶一起把空间变得很平。',
    specs: createPhotoSpecs('DSC03104', '阿勒泰 / 雪村 / 远景', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '200mm',
      shutter: '1/200s',
      aperture: 'f/2.8',
      iso: '2500'
    })
  },
  {
    id: '40',
    file: 'DSC03231.jpg',
    width: 7008,
    height: 3944,
    title: '雪野尽头',
    meta: 'Altay / Open Snowfield',
    location: '中国 新疆 阿勒泰',
    story: '白天的阿勒泰不是纯白的，它会有很多细微的灰蓝变化，让风景显得更有厚度。',
    specs: createPhotoSpecs('DSC03231', '阿勒泰 / 雪野 / 平原', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '104mm',
      shutter: '1/250s',
      aperture: 'f/8',
      iso: '100'
    })
  },
  {
    id: '41',
    file: 'DSC03245.jpg',
    width: 7008,
    height: 3944,
    title: '雪地村庄',
    meta: 'Altay / Quiet Hamlet',
    location: '中国 新疆 阿勒泰',
    story: '人与居住痕迹嵌在雪地里时，画面会保留一种很安静的生活感。',
    specs: createPhotoSpecs('DSC03245', '阿勒泰 / 村庄 / 冬季', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '109mm',
      shutter: '1/200s',
      aperture: 'f/6.3',
      iso: '100'
    })
  },
  {
    id: '42',
    file: 'DSC03261.jpg',
    width: 7008,
    height: 3944,
    title: '雪境层次',
    meta: 'Altay / Winter Layers',
    location: '中国 新疆 阿勒泰',
    story: '远山、树林和屋顶压在同一张平面里，是这组里很典型的一种冬季层次。',
    specs: createPhotoSpecs('DSC03261', '阿勒泰 / 雪景 / 层次', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '92mm',
      shutter: '1/160s',
      aperture: 'f/4',
      iso: '100'
    })
  },
  {
    id: '43',
    file: 'DSC03270.jpg',
    width: 3944,
    height: 7008,
    title: '月上西湖',
    meta: 'Hangzhou / Moon Over West Lake',
    location: '中国 杭州',
    story: '杭州这组更轻，更多是在看树冠、水面和月亮留下来的空白。',
    specs: createPhotoSpecs('DSC03270', '杭州 / 西湖 / 月亮', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '70mm',
      shutter: '1/1000s',
      aperture: 'f/8',
      iso: '100'
    })
  },
  {
    id: '44',
    file: 'DSC03285.jpg',
    width: 7008,
    height: 3944,
    title: '湖岸远望',
    meta: 'Hangzhou / Lake View',
    location: '中国 杭州',
    story: '从高处看西湖时，城市被退到了后面，水面和树带反而成了主角。',
    specs: createPhotoSpecs('DSC03285', '杭州 / 西湖 / 远景', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '24mm',
      shutter: '1/125s',
      aperture: 'f/9',
      iso: '100'
    })
  },
  {
    id: '45',
    file: 'DSC03612.jpg',
    width: 7008,
    height: 3944,
    title: '议会黄昏',
    meta: 'Canberra / Civic Dusk',
    location: '澳大利亚 堪培拉',
    story: '堪培拉这组更像城市空间的观察，黄昏和建筑几何会把画面变得很克制。',
    specs: createPhotoSpecs('DSC03612', '堪培拉 / 黄昏 / 建筑', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '105mm',
      shutter: '1/125s',
      aperture: 'f/4',
      iso: '100'
    })
  },
  {
    id: '46',
    file: 'DSC03622.jpg',
    width: 3944,
    height: 7008,
    title: '城市竖构图',
    meta: 'Canberra / Vertical Study',
    location: '澳大利亚 堪培拉',
    story: '我保留这类竖幅，是因为它会把建筑和天空之间的比例说得更直接。',
    specs: createPhotoSpecs('DSC03622', '堪培拉 / 竖构图 / 城市', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '85mm',
      shutter: '1/200s',
      aperture: 'f/9',
      iso: '100'
    })
  },
  {
    id: '47',
    file: 'DSC03641.jpg',
    width: 3679,
    height: 6996,
    title: '城市结构',
    meta: 'Canberra / Civic Frame',
    location: '澳大利亚 堪培拉',
    story: '这张更偏结构感，线条和建筑边界比具体地标更重要。',
    specs: createPhotoSpecs('DSC03641', '堪培拉 / 结构 / 建筑', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '105mm',
      shutter: '1/250s',
      aperture: 'f/8',
      iso: '100'
    })
  },
  {
    id: '48',
    file: 'DSC03652.jpg',
    width: 7008,
    height: 3944,
    title: '城市横景',
    meta: 'Canberra / Wide Civic',
    location: '澳大利亚 堪培拉',
    story: '横向取景会让城市更像一个被展开的平面，观看方式也更平稳。',
    specs: createPhotoSpecs('DSC03652', '堪培拉 / 横景 / 城市', {
      camera: 'Sony A7 IV',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      focalLength: '70mm',
      shutter: '1/160s',
      aperture: 'f/8',
      iso: '100'
    })
  },
  {
    id: '49',
    file: 'DSC03744.jpg',
    width: 3944,
    height: 7008,
    title: '蓝花树影',
    meta: 'Canberra / Jacaranda',
    location: '澳大利亚 堪培拉',
    story: '蓝紫色花树把建筑和天空连接在一起，这组图会让城市变得柔和很多。',
    specs: createPhotoSpecs('DSC03744', '堪培拉 / 蓝花楹 / 树影', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '70mm',
      shutter: '1/80s',
      aperture: 'f/4',
      iso: '400'
    })
  },
  {
    id: '50',
    file: 'DSC03778.jpg',
    width: 3944,
    height: 7008,
    title: '花冠之上',
    meta: 'Canberra / Bloom Canopy',
    location: '澳大利亚 堪培拉',
    story: '这张更像抬头时的一次停顿，枝条、花冠和留白一起让时间慢下来。',
    specs: createPhotoSpecs('DSC03778', '堪培拉 / 蓝花楹 / 天空', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-105mm F4 G OSS',
      focalLength: '24mm',
      shutter: '1/200s',
      aperture: 'f/10',
      iso: '100'
    })
  },
  {
    id: '51',
    file: 'IMG_9824.jpg',
    width: 3944,
    height: 7008,
    title: '暮色天幕',
    meta: 'Melbourne / Dusk Vertical',
    location: '澳大利亚 墨尔本',
    story: '墨尔本这组里有不少蓝调和城市夜色，这张是更偏空中视角的起点。',
    specs: createPhotoSpecs('IMG_9824', '墨尔本 / 黄昏 / 城市', {
      camera: 'Sony A7 IV',
      lens: 'FE 14mm F1.8 GM',
      focalLength: '14mm',
      shutter: '1/160s',
      aperture: 'f/4',
      iso: '1000'
    })
  },
  {
    id: '52',
    file: 'DSC04382.JPG',
    width: 13951,
    height: 7851,
    title: '城网全景',
    meta: 'Melbourne / City Grid',
    location: '澳大利亚 墨尔本',
    story: '从高处俯瞰墨尔本，街道和楼群像一张被点亮的网格，适合做城市章节的开场。',
    specs: createPhotoSpecs('DSC04382', '墨尔本 / 航拍 / 城市网格', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '24mm',
      shutter: '1/125s',
      aperture: 'f/9',
      iso: '100'
    })
  },
  {
    id: '53',
    file: 'DSC04447.JPG',
    width: 13725,
    height: 7724,
    title: '银河海湾',
    meta: 'Melbourne / Night Sky',
    location: '澳大利亚 墨尔本',
    story: '夜空和海面会把城市暂时推远，这类画面很适合作为章节里的呼吸点。',
    specs: createPhotoSpecs('DSC04447', '墨尔本 / 星空 / 海湾', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '33mm',
      shutter: '4s',
      aperture: 'f/4.5',
      iso: '100'
    })
  },
  {
    id: '54',
    file: 'DSC04479.JPG',
    width: 14016,
    height: 7888,
    title: '海湾曲线',
    meta: 'Melbourne / Coastal Bend',
    location: '澳大利亚 墨尔本',
    story: '海岸线把颜色和地形一起带出来，画面会比纯城市更松弛一些。',
    specs: createPhotoSpecs('DSC04479', '墨尔本 / 海岸 / 曲线', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '59mm',
      shutter: '1/320s',
      aperture: 'f/5',
      iso: '100'
    })
  },
  {
    id: '55',
    file: 'DSC04508.JPG',
    width: 6829,
    height: 3843,
    title: '山海之间',
    meta: 'Melbourne / Coast Outlook',
    location: '澳大利亚 墨尔本',
    story: '远处的山和近处的海在同一张图里出现时，会给这组城市照片多一点呼吸空间。',
    specs: createPhotoSpecs('DSC04508', '墨尔本 / 海岸 / 远望', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '51mm',
      shutter: '1/1000s',
      aperture: 'f/5',
      iso: '100'
    })
  },
  {
    id: '56',
    file: 'DSC04580.JPG',
    width: 5812,
    height: 3269,
    title: '天光压城',
    meta: 'Melbourne / Twilight Towers',
    location: '澳大利亚 墨尔本',
    story: '这张像在看天色把城市压暗的过程，楼群只是其中一层。',
    specs: createPhotoSpecs('DSC04580', '墨尔本 / 天际线 / 黄昏', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '70mm',
      shutter: '1/160s',
      aperture: 'f/4',
      iso: '200'
    })
  },
  {
    id: '57',
    file: 'DSC04693.jpg',
    width: 3941,
    height: 7003,
    title: '海岸竖幅',
    meta: 'Melbourne / Coast Vertical',
    location: '澳大利亚 墨尔本',
    story: '竖幅让海岸线和天空之间的留白变得更明显，画面也更轻。',
    specs: createPhotoSpecs('DSC04693', '墨尔本 / 海岸 / 竖幅', {
      camera: 'Sony A7 IV',
      lens: 'FE 14mm F1.8 GM',
      focalLength: '14mm',
      shutter: '1/800s',
      aperture: 'f/5',
      iso: '100'
    })
  },
  {
    id: '58',
    file: 'DSC04711.JPG',
    width: 7008,
    height: 3944,
    title: '星夜海面',
    meta: 'Melbourne / Milky Way',
    location: '澳大利亚 墨尔本',
    story: '这是这一组里最安静的一张，海面和银河会把整个节奏放慢。',
    specs: createPhotoSpecs('DSC04711', '墨尔本 / 银河 / 夜景', {
      camera: 'Sony A7 IV',
      lens: 'FE 14mm F1.8 GM',
      focalLength: '14mm',
      shutter: '20s',
      aperture: 'f/1.8',
      iso: '3200'
    })
  },
  {
    id: '59',
    file: 'DSC04762.JPG',
    width: 14016,
    height: 7888,
    title: '海湾高地',
    meta: 'Melbourne / Bay Vista',
    location: '澳大利亚 墨尔本',
    story: '从高地看海湾时，水色和山体会让城市感暂时退到后面。',
    specs: createPhotoSpecs('DSC04762', '墨尔本 / 海湾 / 高地', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '24mm',
      shutter: '1/640s',
      aperture: 'f/5',
      iso: '100'
    })
  },
  {
    id: '60',
    file: 'DSC04794.JPG',
    width: 13947,
    height: 7849,
    title: '歌剧院暮色',
    meta: 'Sydney / Opera Twilight',
    location: '澳大利亚 悉尼',
    story: '这张把悉尼最熟悉的地标重新放进了更克制的暮色里，重点反而变成了天空和水面。',
    specs: createPhotoSpecs('DSC04794', '悉尼 / 歌剧院 / 蓝调', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '30mm',
      shutter: '5s',
      aperture: 'f/13',
      iso: '100'
    })
  },
  {
    id: '61',
    file: 'DSC04841.JPG',
    width: 3960,
    height: 6600,
    title: '万神殿穹顶',
    meta: 'Rome / Pantheon',
    location: '意大利 罗马',
    story: '站在穹顶下面往上看时，建筑会变成纯粹的光和几何。',
    specs: createPhotoSpecs('DSC04841', '罗马 / 万神殿 / 穹顶', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '24mm',
      shutter: '1/160s',
      aperture: 'f/2.8',
      iso: '4000'
    })
  },
  {
    id: '62',
    file: 'DSC04910.JPG',
    width: 3944,
    height: 7008,
    title: '罗马教堂穹顶',
    meta: 'Rome / Interior Dome',
    location: '意大利 罗马',
    story: '罗马的室内建筑很容易把视线吸向高处，这张保留的是那种被穹顶牵引的感觉。',
    specs: createPhotoSpecs('DSC04910', '罗马 / 教堂 / 室内', {
      camera: 'Sony A7 IV',
      lens: 'FE 14mm F1.8 GM',
      focalLength: '14mm',
      shutter: '1/160s',
      aperture: 'f/4',
      iso: '1600'
    })
  },
  {
    id: '63',
    file: 'DSC04922.JPG',
    width: 6476,
    height: 3497,
    title: '圣彼得广场',
    meta: 'Vatican / St Peter Square',
    location: '梵蒂冈',
    story: '广场和柱廊在高处会显得非常有秩序，它更像是一张关于空间组织的照片。',
    specs: createPhotoSpecs('DSC04922', '梵蒂冈 / 圣彼得广场 / 建筑', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '48mm',
      shutter: '1/400s',
      aperture: 'f/4.5',
      iso: '100'
    })
  },
  {
    id: '64',
    file: 'DSC04962.JPG',
    width: 3944,
    height: 7008,
    title: '穹顶壁画',
    meta: 'Florence / Painted Dome',
    location: '意大利 佛罗伦萨',
    story: '佛罗伦萨的室内常常会把细节堆到极致，这张更像是在看图像如何覆盖整个空间。',
    specs: createPhotoSpecs('DSC04962', '佛罗伦萨 / 穹顶 / 壁画', {
      camera: 'Sony A7 IV',
      lens: 'FE 14mm F1.8 GM',
      focalLength: '14mm',
      shutter: '1/30s',
      aperture: 'f/1.8',
      iso: '125'
    })
  },
  {
    id: '65',
    file: 'DSC04990.JPG',
    width: 6725,
    height: 3743,
    title: '名画前',
    meta: 'Florence / Museum Scene',
    location: '意大利 佛罗伦萨',
    story: '观众和画作之间的距离，让这张图不只是记录作品，也记录观看本身。',
    specs: createPhotoSpecs('DSC04990', '佛罗伦萨 / 美术馆 / 观看', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '24mm',
      shutter: '1/160s',
      aperture: 'f/2.8',
      iso: '2000'
    })
  },
  {
    id: '66',
    file: 'DSC05026.JPG',
    width: 3944,
    height: 7008,
    title: '城中远眺',
    meta: 'Florence / City Outlook',
    location: '意大利 佛罗伦萨',
    story: '前景人物虚化以后，城市穹顶会像被记忆托住一样出现。',
    specs: createPhotoSpecs('DSC05026', '佛罗伦萨 / 城市 / 远眺', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '50mm',
      shutter: '1/60s',
      aperture: 'f/4',
      iso: '200'
    })
  },
  {
    id: '67',
    file: 'DSC05045.JPG',
    width: 12158,
    height: 6275,
    title: '圣母百花',
    meta: 'Florence / Duomo Blue Hour',
    location: '意大利 佛罗伦萨',
    story: '蓝调时刻的圣母百花大教堂会把整座城市的节奏压得很低，但依然很亮。',
    specs: createPhotoSpecs('DSC05045', '佛罗伦萨 / 圣母百花 / 蓝调', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '70mm',
      shutter: '1/8s',
      aperture: 'f/2.8',
      iso: '100'
    })
  },
  {
    id: '68',
    file: 'DSC05059.JPG',
    width: 3672,
    height: 6828,
    title: '比萨斜塔',
    meta: 'Pisa / Leaning Tower',
    location: '意大利 比萨',
    story: '比萨这张不需要太多解释，塔身本身就足够成为画面的重心。',
    specs: createPhotoSpecs('DSC05059', '比萨 / 斜塔 / 建筑', {
      camera: 'Sony A7 IV',
      lens: 'FE 24-70mm F2.8 GM II',
      focalLength: '47mm',
      shutter: '1/640s',
      aperture: 'f/5',
      iso: '100'
    })
  },
  {
    id: '69',
    file: 'IMG_0103.JPG',
    width: 7731,
    height: 4349,
    title: '海湾星迹',
    meta: 'Tasmania / Freycinet Bay',
    location: '澳大利亚 塔斯马尼亚',
    story: '塔州的海湾在夜里非常安静，天空和海面的层次会把时间感拉长。',
    specs: createPhotoSpecs('IMG_0103', '塔斯马尼亚 / 海湾 / 航拍', {
      camera: 'DJI Air 3S',
      lens: '24.0 mm f/1.7',
      focalLength: '6.72mm',
      shutter: '1/4000s',
      aperture: 'f/1.7',
      iso: '110'
    })
  },
  {
    id: '70',
    file: 'IMG_0104.JPG',
    width: 7795,
    height: 4385,
    title: '山海线条',
    meta: 'Tasmania / Hobart Ridge',
    location: '澳大利亚 塔斯马尼亚',
    story: '从更高处看霍巴特周边，海湾、山体和道路会在同一张图里连起来。',
    specs: createPhotoSpecs('IMG_0104', '塔斯马尼亚 / 霍巴特 / 航拍', {
      camera: 'DJI Air 3S',
      lens: '24.0 mm f/1.7',
      focalLength: '6.72mm',
      shutter: '1/3200s',
      aperture: 'f/1.7',
      iso: '120'
    })
  },
  {
    id: '71',
    file: 'IMG_9836.JPG',
    width: 2268,
    height: 4032,
    title: '湖边暮色',
    meta: 'Melbourne / Albert Park',
    location: '澳大利亚 墨尔本',
    story: '竖向画面会把湖岸和暮色的渐变拉得很长，是一张更偏气氛的城市照片。',
    specs: createPhotoSpecs('IMG_9836', '墨尔本 / 湖岸 / 暮色', {
      camera: 'DJI Air 3S',
      lens: '24.0 mm f/1.7',
      focalLength: '6.72mm',
      shutter: '1/30s',
      aperture: 'f/1.7',
      iso: '430'
    })
  },
  {
    id: '72',
    file: 'DJI_20250930181415_0088_D.JPG',
    width: 4536,
    height: 8064,
    title: '歌剧院俯瞰',
    meta: 'Sydney / Opera Aerial',
    location: '澳大利亚 悉尼',
    story: '无人机视角会让歌剧院和海港的尺度关系一下变得明确，城市像被铺开。',
    specs: createPhotoSpecs('DJI_20250930181415_0088_D', '悉尼 / 歌剧院 / 航拍', {
      camera: 'DJI Air 3S',
      lens: '24.0 mm f/1.7',
      focalLength: '6.72mm',
      shutter: '1/400s',
      aperture: 'f/1.7',
      iso: '1040'
    })
  },
  {
    id: '73',
    file: 'dji_fly_20250806_164146_0014_1754462861072_photo.jpg',
    width: 4032,
    height: 2268,
    title: '海岸悬崖',
    meta: 'Sydney / East Coast',
    location: '澳大利亚 悉尼',
    story: '东区海岸这类俯瞰画面更强调海浪和悬崖之间的边界，很适合放进澳洲海岸章节。',
    specs: createPhotoSpecs('dji_fly_20250806_164146_0014_1754462861072_photo', '悉尼 / 海岸 / 航拍', {
      camera: 'DJI Air 3S',
      lens: '待填写',
      focalLength: '6.72mm',
      shutter: '1/2000s',
      aperture: 'f/1.7',
      iso: '210'
    })
  }
];
