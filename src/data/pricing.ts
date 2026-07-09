export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  highlight?: boolean;
  features: string[];
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "公开浏览",
    price: "Open",
    description: "浏览作品、关注创作者、查看公开活动。",
    features: ["作品浏览", "公开挑战赛", "创作者主页", "活动通知"]
  },
  {
    name: "创作者资料库",
    price: "Early",
    description: "沉淀工作流案例、资料包和直播点评。",
    features: ["工作流案例", "资料包下载", "直播点评", "案例复盘"]
  },
  {
    name: "Studio 计划",
    price: "Pilot",
    description: "面向团队试制样片与内部流程搭建。",
    features: ["团队作品展示", "流程模板", "资源对接", "线下活动"]
  },
  {
    name: "签约创作者",
    price: "Invite",
    description: "为成熟创作者提供项目推荐与联合出品机会。",
    features: ["项目推荐", "品牌案例", "挑战赛曝光", "联合出品"]
  }
];
