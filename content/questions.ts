// Copy of the Q&A section (/porsesh). Lines marked TODO need the lawyer's review.

export const QUESTIONS_HREF = "/porsesh";
export const ASK_HREF = "/porsesh/bepors";
export const TRACK_HREF = "/porsesh/peygiri";

export const questionsCopy = {
  heading: "پرسش و پاسخ حقوقی",
  metaTitle: "پرسش و پاسخ حقوقی: سؤال‌های واقعی و پاسخ وکیل",
  metaDescription:
    "پرسش‌های حقوقی مردم درباره چک و سفته، ملک و اجاره، مطالبه طلب، قرارداد، خانواده و ارث، با پاسخ وکیل. سؤال خود را بدون ثبت‌نام بپرسید.",
  // TODO: lawyer review
  lead: "پاسخ وکیل به پرسش‌های رایج حقوقی را پیدا کنید.",
  askButton: "سؤال خود را بپرسید",
  trackLink: "پیگیری سؤال",
  anonymous: "کاربر ناشناس",
  searchLabel: "جست‌وجو در پرسش‌ها",
  searchPlaceholder: "مثلاً: چک برگشتی",
  categoryLabel: "دسته‌بندی",
  allCategories: "همه دسته‌ها",
  emptyTitle: "هنوز پرسشی منتشر نشده است",
  emptyText: "نخستین سؤال را شما بپرسید؛ پس از پاسخ وکیل در همین‌جا منتشر می‌شود.",
  noResultsTitle: "پرسشی با این مشخصات پیدا نشد",
  noResultsText: "واژه دیگری را امتحان کنید یا سؤال خود را بپرسید.",
  answerHeading: "پاسخ وکیل",
  questionHeading: "متن پرسش",
  sameCategory: "پرسش‌های دیگر این دسته",
  relatedArticles: "مقاله‌های مرتبط",
  // TODO: lawyer review
  disclaimer:
    "پاسخ‌ها جنبه اطلاع‌رسانی عمومی دارند و جایگزین مشاوره تخصصی نیستند. شرایط هر پرونده با پرونده دیگر فرق دارد.",
  // TODO: lawyer review
  /** On each practice hub, above the links to that area's questions. */
  hubLead: "پرسش‌هایی که دیگران در این حوزه پرسیده‌اند و پاسخ وکیل را بخوانید، یا سؤال خود را بدون ثبت‌نام بپرسید.",
  ctaTitle: "پرسش شما شرایط خاص خودش را دارد؟",
  ctaText: "برای بررسی مدارک و شرایط پرونده خودتان درخواست مشاوره ثبت کنید یا با دفتر تماس بگیرید.",
};

export const askCopy = {
  heading: "سؤال حقوقی خود را بپرسید",
  metaTitle: "پرسیدن سؤال حقوقی از وکیل",
  metaDescription:
    "سؤال حقوقی خود را بدون ثبت‌نام بپرسید. پس از بررسی و پاسخ وکیل، پرسش و پاسخ در سایت منتشر می‌شود و با کد پیگیری از وضعیت آن باخبر می‌شوید.",
  lead: "بدون ثبت‌نام از وکیل بپرسید و با کد پیگیری از وضعیت سؤال خود باخبر شوید.",
  // TODO: lawyer review
  privacyWarning:
    "سؤال ممکن است منتشر شود. نام کامل، کد ملی، شماره تماس، شماره پرونده و نشانی را از متن حذف کنید.",
  displayNameLabel: "نام نمایشی",
  displayNamePlaceholder: "نام مستعار شما",
  displayNameHint: "اگر این قسمت را خالی بگذارید، سؤال با نام «کاربر ناشناس» نمایش داده می‌شود.",
  titleLabel: "عنوان سؤال",
  titleHint: "مثلاً چطور ودیعه اجاره را پس بگیرم؟",
  bodyLabel: "متن سؤال",
  bodyHint: "چه اتفاقی افتاده و درباره کدام بخش آن سؤال دارید؟",
  // TODO: lawyer review
  consent: "با انتشار عمومی سؤال و پاسخ موافقم.",
  consentDetail: "متن سؤال ممکن است پیش از انتشار برای حذف اطلاعات شخصی یا اصلاح نگارش ویرایش شود.",
  submit: "ثبت سؤال و دریافت کد پیگیری",
  successText: "سؤال شما ثبت شد و پس از بررسی و پاسخ وکیل منتشر می‌شود.",
  codeLabel: "کد پیگیری",
  codeWarning: "این کد تنها راه پیگیری سؤال شماست؛ آن را نگه دارید. در همین مرورگر هم ذخیره شد.",
  askAnother: "ثبت سؤال دیگر",
};

export const trackCopy = {
  heading: "پیگیری سؤال",
  metaTitle: "پیگیری سؤال حقوقی",
  metaDescription: "وضعیت سؤال حقوقی خود را با کد پیگیری ببینید.",
  lead: "کد پیگیری‌ای را که هنگام ثبت سؤال دریافت کردید وارد کنید.",
  codeLabel: "کد پیگیری",
  codeHint: "۱۰ نویسه، مثل K7QM3-XH9TB. خط تیره لازم نیست.",
  submit: "پیگیری",
  mine: "سؤال‌های من",
  mineHint: "سؤال‌هایی که از همین مرورگر ثبت کرده‌اید.",
  forget: "حذف از این فهرست",
  status: {
    waiting: "در انتظار بررسی",
    published: "پاسخ داده و منتشر شد",
    closed: "منتشر نمی‌شود",
  },
  statusText: {
    waiting: "سؤال شما ثبت شده و هنوز بررسی یا منتشر نشده است.",
    published: "پاسخ وکیل منتشر شده است.",
    closed: "این سؤال در سایت منتشر نمی‌شود. برای بررسی موضوع خود می‌توانید درخواست مشاوره ثبت کنید.",
  },
  notFound: "سؤالی با این کد پیدا نشد. کد را دوباره بررسی کنید.",
  view: "دیدن پرسش و پاسخ",
};
