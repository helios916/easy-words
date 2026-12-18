/**
 * 公益共享 & Buy Me a Coffee 支持配置
 * ---------------------------------------------------------
 * 已预置微信收款码与 Dodo Payments 海外支付链接 / 二维码，
 * 如需替换，只需修改此文件或替换 public/donate/ 下对应图片即可。
 */
export interface SupportConfig {
  projectName: string;
  tagline: string;
  projectStory: string;
  coffeeAmountHint: string;
  domestic: {
    enabled: boolean;
    afdianUrl: string;
    afdianLabel: string;
    qrImageUrl: string;
    qrTip: string;
  };
  overseas: {
    enabled: boolean;
    dodoUrl: string;
    dodoLabel: string;
    dodoQrImageUrl: string;
    dodoQrTip: string;
    kofiUrl: string;
    kofiLabel: string;
    bmcUrl: string;
    bmcLabel: string;
  };
}

export const SUPPORT_CONFIG: SupportConfig = {
  projectName: 'EasyWords',
  tagline: '公益共享 · 让每个英语单词都能动起来',
  projectStory:
    'EasyWords 坚持免费开放给每一位英语学习者、小朋友和老师使用，不设付费墙、不插广告。目前已全量解锁 22 个高频生活场景、286 个动图单词与双语词卡——如果你觉得这些会动的小词卡片帮到了你，欢迎请作者喝杯咖啡！',
  coffeeAmountHint: '一杯咖啡 · 随心支持',
  domestic: {
    enabled: true,
    afdianUrl: '',
    afdianLabel: '前往爱发电支持（微信 / 支付宝）',
    qrImageUrl: '/donate/wechat-qr.jpg',
    qrTip: '微信扫码请作者喝杯咖啡 · 纯自愿支持',
  },
  overseas: {
    enabled: true,
    dodoUrl: 'https://checkout.dodopayments.com/buy/pdt_0NuLIUOGyecqL3icdeSmA?quantity=1',
    dodoLabel: '前往 Dodo Payments 支持（全球银行卡 / Apple Pay）',
    dodoQrImageUrl: '/donate/dodo-qr.png',
    dodoQrTip: '手机扫码或点击上方按钮直达 Dodo Payments 收银台',
    kofiUrl: '',
    kofiLabel: 'Support on Ko-fi (PayPal / Card)',
    bmcUrl: '',
    bmcLabel: 'Buy Me a Coffee',
  },
};
