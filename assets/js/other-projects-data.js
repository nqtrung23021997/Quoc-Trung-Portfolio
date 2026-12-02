/**
 * Other Projects Archive Data (Categorized by Sector)
 * Sourced strictly from project portfolio records
 * Supports dual language (EN & VI)
 */

const otherProjectsData = [
  {
    id: "sector-health",
    filterKey: "health",
    code: "SEC-01",
    spanTwo: true,
    title: {
      en: "Healthcare Sector Projects",
      vi: "Dự Án Lĩnh Vực Y Tế (Healthcare)"
    },
    subtitle: {
      en: "Hospitals, Medical Centres, Surgical & Clinical Facilities",
      vi: "Bệnh Viện, Trung Tâm Y Khoa & Cơ Sở Phẫu Thuật Chuyên Sâu"
    },
    projects: [
      { name: "New Women’s and Children’s Hospital (nWCH)", location: "Adelaide, SA" },
      { name: "Ashford Hospital Refurbishment", location: "Adelaide, SA" },
      { name: "Woodville Medical Centre", location: "Adelaide, SA" },
      { name: "Calvary Elizabeth Vale Hospital", location: "Adelaide, SA" },
      { name: "RFDS Port Augusta", location: "Adelaide, SA" },
      { name: "The Queen Elizabeth Hospital Ward Block", location: "Adelaide, SA" },
      { name: "Western Hospital", location: "Adelaide, SA" },
      { name: "Radiology SA 88 O’Connor Street", location: "North Adelaide, SA" },
      { name: "Latrobe Regional Hospital", location: "Melbourne, VIC" },
      { name: "SA Health RMCLHN Security and Nurse Call", location: "Adelaide, SA" },
      { name: "Francis House", location: "UK" },
      { name: "Health Brisbane", location: "QLD" },
      { name: "Alice Springs Hospital New Hybrid Operating Facility", location: "NT" },
      { name: "Women’s and Children’s Hospital (WCH)", location: "Adelaide, SA" },
      { name: "Limestone Coast Mount Gambier Hospital", location: "SA" },
      { name: "Limestone Coast Naracoorte Hospital", location: "SA" },
      { name: "WCH Additional Sustainment Works", location: "Adelaide, SA" },
      { name: "KIHS Infrastructure & Worker Upgrades", location: "Adelaide, SA" },
      { name: "WCH Adolescent Services", location: "Adelaide, SA" },
      { name: "PHH Calvary Private Hospital", location: "Adelaide, SA" },
      { name: "School of the Air (SOTA) Tenancy", location: "Adelaide, SA" }
    ]
  },
  {
    id: "sector-office",
    filterKey: "office",
    code: "SEC-02",
    spanTwo: false,
    title: {
      en: "Office Projects",
      vi: "Dự Án Văn Phòng & Trụ Sở (Office)"
    },
    subtitle: {
      en: "Commercial Workplaces, Civic Headquarters & Fitouts",
      vi: "Tòa Nhà Văn Phòng, Trụ Sở Cơ Quan & Nội Thất Thương Mại"
    },
    projects: [
      { name: "120 Collins Street", location: "Melbourne, VIC" },
      { name: "150 Aldersgate Street", location: "Adelaide, SA" },
      { name: "Rialto", location: "Melbourne, VIC" },
      { name: "Otello Kent Town", location: "SA" },
      { name: "Keolis Downer Rail Operations", location: "SA" },
      { name: "Stirling Street Thebarton", location: "SA" },
      { name: "Department of Home Affairs", location: "Adelaide, SA" },
      { name: "Alice Plaza, Alice Springs Fitouts", location: "NT" }
    ]
  },
  {
    id: "sector-datacentre",
    filterKey: "datacentre",
    code: "SEC-03",
    spanTwo: false,
    title: {
      en: "Data Centre Projects",
      vi: "Dự Án Trung Tâm Dữ Liệu (Data Centre)"
    },
    subtitle: {
      en: "Hyperscale & Mission-Critical Infrastructure",
      vi: "Hạ Tầng Dữ Liệu Siêu Quy Mô & Độ Tin Cậy Cao"
    },
    projects: [
      { name: "NextDC A1 Adelaide Data Centre", location: "SA" },
      { name: "NextDC M2 Melbourne Data Centre", location: "VIC" },
      { name: "MEL04 Data Centre", location: "VIC" },
      { name: "MEL05 Data Centre", location: "VIC" },
      { name: "MEL07 Data Centre", location: "VIC" },
      { name: "MEL11 Data Centre", location: "VIC" }
    ]
  },
  {
    id: "sector-education",
    filterKey: "education",
    code: "SEC-04",
    spanTwo: false,
    title: {
      en: "Education Projects",
      vi: "Dự Án Giáo Dục (Education)"
    },
    subtitle: {
      en: "Schools, Libraries & University Campuses",
      vi: "Trường Học, Thư Viện & Khuôn Viên Đại Học"
    },
    projects: [
      { name: "St Columba Junior School", location: "Adelaide, SA" },
      { name: "St Martins Primary School", location: "Adelaide, SA" },
      { name: "Cabra Aquinas Building", location: "Adelaide, SA" },
      { name: "Blackfriars Priory School – Existing Library", location: "Adelaide, SA" },
      { name: "UniSA Mawson Lakes", location: "Adelaide, SA" }
    ]
  },
  {
    id: "sector-mixeduse",
    filterKey: "mixeduse",
    code: "SEC-05",
    spanTwo: false,
    title: {
      en: "Mixed Use & Residential Projects",
      vi: "Dự Án Khu Phức Hợp & Nhà Ở (Mixed Use)"
    },
    subtitle: {
      en: "Apartments, Student Accommodation & Multi-Use",
      vi: "Căn Hộ, Ký Túc Xá Sinh Viên & Tổ Hợp Đa Năng"
    },
    projects: [
      { name: "Otello, Bowden", location: "SA" },
      { name: "188 & 196 Grenfell Street Student Accommodation", location: "SA" },
      { name: "HCSA – Wirra Mikangka", location: "SA" },
      { name: "St Andrews Apartments", location: "SA" }
    ]
  },
  {
    id: "sector-resources",
    filterKey: "resources",
    code: "SEC-06",
    spanTwo: false,
    title: {
      en: "Resources Projects",
      vi: "Dự Án Tài Nguyên & Khoáng Sản (Resources)"
    },
    subtitle: {
      en: "Mining, Agribusiness & Site Lighting Infrastructure",
      vi: "Khai Khoáng, Nông Nghiệp & Hạ Tầng Chiếu Sáng Công Nghiệp"
    },
    projects: [
      { name: "BHP Prominent Hill Car parking Lighting", location: "SA" },
      { name: "AGT Roseworthy Expansion", location: "SA" },
      { name: "AGT Wagga Wagga", location: "NSW" }
    ]
  },
  {
    id: "sector-transport",
    filterKey: "transport",
    code: "SEC-07",
    spanTwo: false,
    title: {
      en: "Transport & Mobility Projects",
      vi: "Dự Án Giao Thông & Vận Tải (Transport)"
    },
    subtitle: {
      en: "Airports, Aviation Hubs & Mobility Terminals",
      vi: "Sân Bay Quốc Tế & Hạ Tầng Trung Chuyển"
    },
    projects: [
      { name: "Adelaide Airport Services Consultant", location: "SA" },
      { name: "Arding & Hobbs", location: "London, UK" },
      { name: "Brisbane Airport", location: "QLD" }
    ]
  },
  {
    id: "sector-agedcare",
    filterKey: "agedcare",
    code: "SEC-08",
    spanTwo: false,
    title: {
      en: "Aged Care Projects",
      vi: "Dự Án Chăm Sóc Người Cao Tuổi (Aged Care)"
    },
    subtitle: {
      en: "Assisted Living & Specialized Care Facilities",
      vi: "Cơ Sở Dưỡng Lão & Chăm Sóc Sức Khỏe Chuyên Biệt"
    },
    projects: [
      { name: "ACQSC Health", location: "Adelaide, SA" },
      { name: "Resthaven Westbourne Park", location: "SA" },
      { name: "Southern Cross Pearl Aged Care", location: "SA" }
    ]
  },
  {
    id: "sector-retail",
    filterKey: "retail",
    code: "SEC-09",
    spanTwo: false,
    title: {
      en: "Retail Projects",
      vi: "Dự Án Bán Lẻ & Thương Mại (Retail)"
    },
    subtitle: {
      en: "Shopping Centres, Flagship Stores & Supermarkets",
      vi: "Trung Tâm Mua Sắm, Cửa Hàng & Siêu Thị"
    },
    projects: [
      { name: "Ashurst Fit Out 80 Collins Street", location: "Melbourne, VIC" },
      { name: "Aldinga Shopping Centre", location: "SA" },
      { name: "Carla Zampatti, 166 Burnside Village", location: "SA" },
      { name: "Alice Plaza Woolworths", location: "NT" }
    ]
  },
  {
    id: "sector-community",
    filterKey: "community",
    code: "SEC-10",
    spanTwo: false,
    title: {
      en: "Community Projects",
      vi: "Dự Án Cộng Đồng (Community)"
    },
    subtitle: {
      en: "Aquatic Centres, Reserves & Public Facilities",
      vi: "Trung Tâm Bơi Lội, Câu Lạc Bộ & Tiện Ích Công Cộng"
    },
    projects: [
      { name: "Payneham Memorial Swimming Centre", location: "SA" },
      { name: "Kensington Garden Reserve Clubroom", location: "SA" },
      { name: "West Beach Parks Pool", location: "SA" }
    ]
  },
  {
    id: "sector-industrial",
    filterKey: "industrial",
    code: "SEC-11",
    spanTwo: false,
    title: {
      en: "Industrial Projects",
      vi: "Dự Án Công Nghiệp (Industrial)"
    },
    subtitle: {
      en: "Manufacturing & Production Facilities",
      vi: "Nhà Máy Sản Xuất & Cơ Sở Công Nghiệp"
    },
    projects: [
      { name: "Bedford Manufacturing Facility", location: "SA" }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = otherProjectsData;
}
