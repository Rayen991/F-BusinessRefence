"use client";

import { useState, useEffect } from "react";
import FeaturedProperties from "./FeaturedProperties";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const ServicesSection = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selected, setSelected] = useState("nearby"); // Filter state like mobile app
  const [userLocation, setUserLocation] = useState(null);

  const fetchCategories = async () => {
    try {
      const { data: categoriesData, error: catError } = await supabase
        .from("categorie")
        .select("*");
      if (catError) throw catError;

      // Get company counts per category
      const { data: companiesData, error: compError } = await supabase
        .from("company")
        .select("id, categorie(id, name)");
      if (compError) throw compError;

      const companiesWithProfile = await Promise.all(
        companiesData.map(async (company) => {
          const { data: profiles } = await supabase
            .from("profiles")
            .select("picture, is_company")
            .eq("company_id", company.id)
            .limit(1);

          const isCompany = profiles.length > 0 && profiles[0].is_company;
          return { ...company, is_company: isCompany };
        })
      );

      const activeCompanies = companiesWithProfile.filter((c) => c.is_company);

      const categoryCountMap = activeCompanies.reduce((acc, comp) => {
        const catId = comp.categorie.id;
        acc[catId] = (acc[catId] || 0) + 1;
        return acc;
      }, {});

      const formattedCategories = categoriesData.map((cat) => ({
        key: cat.id.toString(),
        value: cat.name,
        count: categoryCountMap[cat.id] || 0,
      }));

      formattedCategories.sort((a, b) => b.count - a.count);

      const allCategory = {
        key: "0",
        value: "All",
        count: activeCompanies.length,
      };

      setCategories([allCategory, ...formattedCategories]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Get user location (optional)
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.log("Error getting location:", error);
        }
      );
    }
  };

  useEffect(() => {
    fetchCategories();
    getUserLocation();
  }, []);

  const filterButtons = [
    { key: "nearby", label: "Near by" },
    { key: "toprated", label: "Top rated" },
    { key: "recentlyjoined", label: "Recently joined" },
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12">
          {/* Header with Category Dropdown - Mobile App Style */}
          <div className="d-flex align-items-center justify-content-between w-100 mb-4">
            <h2 className="fw-bold mb-0" style={{ fontSize: "24px" }}>
              Discover
            </h2>

            <div className="position-relative" style={{ width: "60%" }}>
              <select
                className="form-select shadow-sm"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{
                  backgroundColor: "white",
                  border: "1px solid #ddd",
                  borderRadius: "15px",
                  padding: "10px 15px",
                  fontSize: "14px",
                  color: "black",
                  width: "90%",
                  marginLeft: "5%",
                }}
              >
                {categories.map((category) => (
                  <option key={category.key} value={category.value}>
                    {category.value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Buttons - Mobile App Style */}
          <div className="d-flex gap-2 mb-4 flex-wrap">
            {filterButtons.map((filter) => (
              <button
                key={filter.key}
                className={`btn ${
                  selected === filter.key
                    ? "btn-primary text-white"
                    : "btn-outline-secondary"
                }`}
                onClick={() => setSelected(filter.key)}
                style={{
                  borderRadius: "20px",
                  padding: "8px 20px",
                  fontSize: "14px",
                  fontWeight: "500",
                  border: selected === filter.key ? "none" : "1px solid #ddd",
                  backgroundColor:
                    selected === filter.key ? "#007bff" : "white",
                  color: selected === filter.key ? "white" : "#666",
                  transition: "all 0.3s ease",
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Featured Properties Component */}
          <FeaturedProperties
            selectedCategory={selectedCategory}
            selectedFilter={selected}
            userLocation={userLocation}
          />
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
