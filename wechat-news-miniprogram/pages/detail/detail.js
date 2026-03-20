Page({
  data: {
    news: {}
  },
  
  onLoad(options) {
    const newsId = parseInt(options.id);
    const newsList = [
      {
        title: "微信发布最新版本",
        content: "微信团队今日发布了最新版本，新增了语音转文字、图片识别等多项实用功能，用户体验得到大幅提升。",
        link: "https://example.com/news1"
      },
      {
        title: "2026年全国高考时间确定",
        content: "教育部今日公布了2026年全国高考时间安排，将于6月7日至9日举行，考试科目和分值保持不变。",
        link: "https://example.com/news2"
      },
      {
        title: "新能源汽车销量增长",
        content: "据统计，今年第一季度新能源汽车销量同比增长35%，市场份额达到25%，预计全年销量将突破1000万辆。",
        link: "https://example.com/news3"
      }
    ];
    
    this.setData({
      news: newsList[newsId]
    });
  }
});
