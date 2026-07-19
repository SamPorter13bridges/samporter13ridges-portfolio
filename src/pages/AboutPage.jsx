import { Footer, Navbar } from '../components/Layout';
import SocialIcon from '../components/SocialIcon';

export default function AboutPage() {
  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <section className="about-panel">
          <div className="about-panel-image-wrap">
            <img alt="SamPorter13ridges" className="about-image" src="/profile/IMG_9021.jpg" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">关于 我 | About me</span>
            <h1>一点自我介绍，<br /><span>也是我拍照的方式。</span></h1>
            <p>Hi, 我是SamPorter13ridges，之所以叫这个名字是喜欢玩小岛秀夫的死亡搁浅系列，如今这个社会越来越原子化，大家也变得越来越冷漠，所以我想像Sam一样，通过照片将大家连接起来。</p>
            <p>我喜欢山脉、城市边缘、黄昏、夜色，也喜欢那些带有停顿感的时刻。这个网站会持续整理我的旅行影像、地点足迹，以及一张张被随机重新观看的照片。</p>
            <p>我的社交账号：</p>
            <div className="about-social-list">
              <a className="about-social-link" href="https://www.xiaohongshu.com/user/profile/62b5e2bb000000001902b491" target="_blank" rel="noreferrer">
                <SocialIcon platform="xiaohongshu" /><span>TWi1ighT</span>
              </a>
              <a className="about-social-link" href="https://v.douyin.com/r3uWbL1maUU/" target="_blank" rel="noreferrer">
                <SocialIcon platform="douyin" /><span>SamPorter13ridges</span>
              </a>
              <a className="about-social-link" href="https://www.instagram.com/samporter_13ridges" target="_blank" rel="noreferrer">
                <SocialIcon platform="instagram" /><span>samporter_13ridges</span>
              </a>
            </div>
            <p>
              我的设备：<br />
              SONY A7M4<br />SONY 24-70 GM2<br />SONY 70-200 GM2<br />SONY 14 GM<br />
              DJI Mini4 Pro<br />DJI Action6<br />DJI Pocket3
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
