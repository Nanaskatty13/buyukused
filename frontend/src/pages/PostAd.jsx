// frontend/src/pages/PostAd.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createProductWithFiles } from "../services/api";

import LaptopForm, {
  LAPTOP_BRANDS,
} from "../components/LaptopForm";

import TabletForm, {
  TABLET_BRANDS,
} from "../components/TabletForm";

import GameConsoleForm from "../components/GameConsoleForm";
import AppleWatchForm from "../components/AppleWatchForm";
import TVForm from "../components/TVForm";
import CarForm from "../components/CarForm";
import AutoSpareParts from "../components/Autospareparts";

// ✅ IMPORT THE DEDICATED ACCESSORIES FORM
import AccessoriesForm from "../components/AccessoriesForm";

// ============================================================
// LOCATION DATA
// ============================================================

const countries = ["Ghana"];

const regions = [
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern",
  "Greater Accra", "North East", "Northern", "Oti", "Savannah",
  "Upper East", "Upper West", "Volta", "Western", "Western North",
];

const citiesByRegion = {
  Ahafo: ["Goaso", "Mim", "Hwidiem", "Bechem", "Kenyasi", "Duayaw Nkwanta", "Tepa"],
  Ashanti: ["Kumasi", "Obuasi", "Tafo", "Bekwai", "Mampong", "Konongo", "Ejura", "Agogo", "Offinso", "Nkawie", "Oforikrom", "Asokore Mampong", "Suame", "Atwima", "Kwadaso", "Bantama", "Adum", "Bohyen", "Domeabra", "Mpatuam", "Effiduase", "Juaso", "Nhyiaeso", "Tepa", "Duayaw Nkwanta", "Kenyasi", "Kukuom", "Fomena", "Ahensan"],
  Bono: ["Sunyani", "Berekum", "Dormaa Ahenkro", "Kintampo", "Japekrom", "Nsoatre", "Odumase", "Drobo"],
  "Bono East": ["Techiman", "Yeji", "Kintampo", "Atebubu", "Pru", "Kwame Danso", "Sampa", "Badu", "Tuobodom"],
  Central: ["Cape Coast", "Elmina", "Kasoa", "Winneba", "Mfantseman", "Abura Dunkwa", "Assin Fosu", "Asikuma", "Ajumako", "Awutu", "Bawjiase", "Senya Beraku", "Gomoa Fetteh", "Budumburam"],
  Eastern: ["Koforidua", "Nkawkaw", "Oda", "Asamankese", "Akwatia", "Kibi", "Suhum", "Mpraeso", "Somanya", "Odumase", "Aburi", "Nsawam", "Akropong", "Begoro", "Hohoe", "Kpando", "Ho", "Peki", "Denu", "Aflao", "Keta"],
  "Greater Accra": ["Accra", "Kwame Nkrumah Circle", "Tema", "Ashaiman", "Madina", "Adenta", "Dansoman", "Kaneshie", "Osu", "Labone", "Labadi", "Dzorwulu", "Achimota", "Legon", "Okponglo", "Bawaleshie", "Nungua", "Teshie", "Sakumono", "Spintex", "Lashibi", "East Legon", "West Legon", "Dodowa", "Prampram", "Afienya", "Tema New Town", "Amasaman", "Weija", "Gbawe", "Mallam", "Bortianor", "Ablekuma", "Korle Bu", "Mamprobi", "Chorkor", "James Town", "Ussher Town", "Adabraka", "Asylum Down", "Cantoments", "Airport"],
  "North East": ["Nalerigu", "Walewale", "Bawku", "Gambaga", "Bunkpurugu", "Yunyoo", "Chereponi"],
  Northern: ["Tamale", "Savelugu", "Yendi", "Dalun", "Kpatinga", "Gushegu", "Karaga", "Zabzugu", "Tolon", "Kumbungu"],
  Oti: ["Dambai", "Kpando", "Jasikan", "Nkwanta", "Brewaniase", "Worawora", "Gbi", "Apesokubi"],
  Savannah: ["Damongo", "Bole", "Salaga", "Yapei", "Sawla", "Larabanga", "Daboya"],
  "Upper East": ["Bolgatanga", "Bawku", "Navrongo", "Paga", "Sandema", "Zuarungu", "Tongo", "Garu", "Tempane", "Pusiga"],
  "Upper West": ["Wa", "Jirapa", "Lawra", "Nandom", "Tumu", "Gwollu", "Kaleo", "Dere", "Duori"],
  Volta: ["Ho", "Hohoe", "Keta", "Aflao", "Kpando", "Sogakope", "Anloga", "Kpedze", "Denu", "Akatsi", "Abor", "Dzodze", "Anyako", "Togoville", "Kedzi", "Agbledomi", "Klikor"],
  Western: ["Sekondi", "Takoradi", "Tarkwa", "Shama", "Essikado", "Aboadze", "Fijai", "Effiakuma", "Kwesimintim", "Nkroful", "Axim", "Half Assini", "Agona", "Anyinam", "Enchi", "Juaboso"],
  "Western North": ["Sefwi Wiawso", "Sefwi Debiso", "Bibiani", "Awiaso", "Asafo", "Sefwi Bekwai", "Akontombra"],
};

// ============================================================
// PHONE COLORS
// ============================================================

const phoneColors = [
  "Burgundy", "Glacier", "Silver", "Black", "Space Gray", "Orange", "Deep Blue",
  "Gold", "White", "Blue", "Coral", "Yellow", "Red", "Purple", "Green",
  "Midnight Green", "Graphite", "Pacific Blue", "Midnight", "Starlight", "Pink",
  "Sierra Blue", "Alpine Green", "Deep Purple", "Space Black", "Black Titanium",
  "White Titanium", "Blue Titanium", "Natural Titanium", "Desert Titanium", "Teal",
  "Ultramarine", "Product Red", "Rose Gold", "Matte Black", "Jet Black",
];

// ============================================================
// ACCESSORIES
// ============================================================

const ACCESSORY_TYPES = [
  "Phone Case", "Screen Protector", "Charger", "Charging Cable", "Power Bank",
  "Earphones", "Headphones", "Bluetooth Speaker", "Smart Watch", "Watch Strap",
  "Wireless Charger", "Car Charger", "Car Mount", "Phone Holder", "Laptop Bag",
  "Laptop Sleeve", "Laptop Charger", "USB Hub", "Keyboard", "Mouse", "Mouse Pad",
  "HDMI Cable", "Adapter", "Memory Card", "USB Flash Drive", "Game Controller", "Other",
];

const CONDITIONS = ["Brand New", "Like New", "Excellent", "Good", "Fair", "Poor"];

// ============================================================
// COMPONENT
// ============================================================

const PostAd = () => {
  const { user, token, login, register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const [selectedCountry, setSelectedCountry] = useState("Ghana");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedStorage, setSelectedStorage] = useState([]);

  const [formData, setFormData] = useState({
    title: "", price: "", category: "electronics", location: "Ghana", description: "",
    sellerName: "", sellerPhone: "", brand: "", model: "", color: "", condition: "Good",
    warranty: "", negotiation: false, swapAccepted: false, storage: "", batteryHealth: "",
    faceId: "", simStatus: "", processor: "", ram: "", screenSize: "", graphics: "", year: "",
    connectivity: "", accessoryType: "", compatibility: "", accessoryColor: "",
    accessoryMaterial: "", consoleType: "", edition: "", discDrive: "", controllersIncluded: "",
    battery: "", resolution: "", videoOutput: "", watchSize: "", tvType: "",
    displayTechnology: "", refreshRate: "", operatingSystem: "", hdr: "", hdmiPorts: "",
    usbPorts: "", smartTV: false, voiceControl: false, wallMountable: false, mileage: "",
    bodyType: "", fuelType: "", transmission: "", driveType: "", engineSize: "",
    seatingCapacity: "", exteriorColor: "", interiorColor: "", sparePartCategory: "",
    sparePartType: "", sparePartBrand: "", sparePartPartNumber: "", sparePartCondition: "",
    sparePartCompatibility: "", sparePartVehicleMake: "", sparePartVehicleModel: "",
    sparePartVehicleYearFrom: "", sparePartVehicleYearTo: "", sparePartPosition: "",
    sparePartSide: "", sparePartMaterial: "", sparePartColor: "", sparePartQuantity: "",
    sparePartWarranty: "", sparePartNewUsed: "", sparePartOriginal: "", sparePartOem: "",
  });

  const [mediaItems, setMediaItems] = useState([]);

  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const categoryMap = {
    phones: "Phones", laptops: "Laptops", tablets: "Tablets",
    accessories: "Accessories", electronics: "Electronics",
    gameConsoles: "Game Consoles", smartwatches: "Smartwatches",
    tvs: "TVs", cars: "Cars", carSpareParts: "Spare Parts",
  };

  const isPhone = formData.category === "phones";
  const isLaptop = formData.category === "laptops";
  const isTablet = formData.category === "tablets";
  const isAccessory = formData.category === "accessories";
  const isGameConsole = formData.category === "gameConsoles";
  const isSmartwatch = formData.category === "smartwatches";
  const isTV = formData.category === "tvs";
  const isCar = formData.category === "cars";
  const isCarSpareParts = formData.category === "carSpareParts";

  useEffect(() => {
    let location = selectedCountry;
    if (selectedRegion) location = `${selectedRegion}, ${location}`;
    if (selectedCity) location = `${selectedCity}, ${location}`;
    setFormData((prev) => ({ ...prev, location }));
  }, [selectedCountry, selectedRegion, selectedCity]);

  useEffect(() => {
    return () => {
      mediaItems.forEach((item) => {
        if (item.preview) URL.revokeObjectURL(item.preview);
      });
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleColorChange = (e) => {
    const value = e.target.value;
    if (!value) return;
    setSelectedColors((prev) => {
      if (prev.includes(value)) return prev;
      const updated = [...prev, value];
      setFormData((current) => ({ ...current, color: updated.join(", ") }));
      return updated;
    });
    e.target.value = "";
  };

  const removeColor = (colorToRemove) => {
    setSelectedColors((prev) => {
      const updated = prev.filter((color) => color !== colorToRemove);
      setFormData((current) => ({ ...current, color: updated.join(", ") }));
      return updated;
    });
  };

  const handleStorageChange = (e) => {
    const value = e.target.value;
    if (!value) return;
    setSelectedStorage((prev) => {
      if (prev.includes(value)) return prev;
      const updated = [...prev, value];
      setFormData((current) => ({ ...current, storage: updated.join(", ") }));
      return updated;
    });
    e.target.value = "";
  };

  const removeStorage = (storageToRemove) => {
    setSelectedStorage((prev) => {
      const updated = prev.filter((storage) => storage !== storageToRemove);
      setFormData((current) => ({ ...current, storage: updated.join(", ") }));
      return updated;
    });
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setFormData((prev) => ({
      ...prev,
      category,
      ...(category !== "phones" ? { simStatus: "", batteryHealth: "", faceId: "" } : {}),
      ...(category !== "laptops" ? { processor: "", ram: "", screenSize: "", graphics: "" } : {}),
      ...(category !== "tablets" ? { year: "", connectivity: "" } : {}),
      ...(category !== "accessories" ? { accessoryType: "", compatibility: "", accessoryColor: "", accessoryMaterial: "" } : {}),
      ...(category !== "gameConsoles" ? { consoleType: "", edition: "", discDrive: "", controllersIncluded: "", battery: "", resolution: "", videoOutput: "" } : {}),
      ...(category !== "smartwatches" ? { watchSize: "" } : {}),
      ...(category !== "tvs" ? { tvType: "", displayTechnology: "", refreshRate: "", operatingSystem: "", hdr: "", hdmiPorts: "", usbPorts: "", smartTV: false, voiceControl: false, wallMountable: false } : {}),
      ...(category !== "cars" ? { mileage: "", bodyType: "", fuelType: "", transmission: "", driveType: "", engineSize: "", seatingCapacity: "", exteriorColor: "", interiorColor: "" } : {}),
      ...(category !== "carSpareParts"
        ? {
            sparePartCategory: "", sparePartType: "", sparePartBrand: "", sparePartPartNumber: "",
            sparePartCondition: "", sparePartCompatibility: "", sparePartVehicleMake: "",
            sparePartVehicleModel: "", sparePartVehicleYearFrom: "", sparePartVehicleYearTo: "",
            sparePartPosition: "", sparePartSide: "", sparePartMaterial: "", sparePartColor: "",
            sparePartQuantity: "", sparePartWarranty: "", sparePartNewUsed: "",
            sparePartOriginal: "", sparePartOem: "",
          }
        : {}),
    }));
    if (category !== "phones") {
      setSelectedColors([]);
      setSelectedStorage([]);
      setFormData((prev) => ({ ...prev, color: "", storage: "" }));
    }
    setError("");
  };

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
    setSelectedRegion("");
    setSelectedCity("");
  };

  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
    setSelectedCity("");
  };

  const handleCityChange = (e) => setSelectedCity(e.target.value);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    const imageFiles = selected.filter((file) => file.type.startsWith("image/"));
    if (!imageFiles.length) {
      setError("Please select valid image files.");
      e.target.value = "";
      return;
    }
    const existingImages = mediaItems.filter((item) => item.type === "image").length;
    const remaining = 5 - existingImages;
    if (remaining <= 0) {
      setError("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }
    const filesToAdd = imageFiles.slice(0, remaining);
    const newItems = filesToAdd.map((file) => ({
      file, preview: URL.createObjectURL(file), type: "image",
    }));
    setMediaItems((prev) => [...prev, ...newItems]);
    if (imageFiles.length > remaining) {
      setError(`Only ${remaining} more image${remaining === 1 ? "" : "s"} can be added.`);
    } else {
      setError("");
    }
    e.target.value = "";
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      e.target.value = "";
      return;
    }
    if (mediaItems.some((item) => item.type === "video")) {
      setError("You can upload only one video.");
      e.target.value = "";
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("Video must be smaller than 50MB.");
      e.target.value = "";
      return;
    }
    setMediaItems((prev) => [
      ...prev, { file, preview: URL.createObjectURL(file), type: "video" },
    ]);
    setError("");
    e.target.value = "";
  };

  const removeMedia = (index) => {
    const item = mediaItems[index];
    if (item?.preview) URL.revokeObjectURL(item.preview);
    setMediaItems((prev) => prev.filter((_, i) => i !== index));
  };

  const goToNextStep = () => {
    setError("");
    if (!formData.title.trim()) return setError("Please enter an ad title.");
    if (formData.price === "" || formData.price === null || formData.price === undefined) return setError("Please enter a price.");
    if (Number(formData.price) < 0) return setError("Price cannot be negative.");
    if (!formData.sellerPhone.trim()) return setError("Please enter your phone number.");
    if (isLaptop && !formData.brand) return setError("Please select a laptop brand.");
    if (isTablet && !formData.brand) return setError("Please select a tablet brand.");
    if (isAccessory && !formData.accessoryType) return setError("Please select the accessory type.");
    if (isGameConsole && !formData.brand) return setError("Please select a console brand.");
    if (isSmartwatch && !formData.brand) return setError("Please select a smartwatch brand.");
    if (isTV && !formData.brand) return setError("Please select a TV brand.");
    if (isCar && !formData.brand) return setError("Please select a car brand.");
    setStep(2);
  };

  const goToPreviousStep = () => {
    setStep(1);
    setError("");
  };

  const buildProductFormData = () => {
    const form = new FormData();
    const mappedCategory = categoryMap[formData.category] || formData.category;

    const baseFields = {
      title: formData.title.trim(),
      price: formData.price,
      category: mappedCategory,
      location: formData.location,
      description: formData.description.trim(),
      sellerName: formData.sellerName.trim(),
      sellerPhone: formData.sellerPhone.trim(),
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      color: formData.color.trim(),
      condition: formData.condition,
      warranty: formData.warranty,
      negotiation: String(formData.negotiation),
      swapAccepted: String(formData.swapAccepted),
    };

    if (isPhone) {
      if (formData.storage) baseFields.storage = formData.storage.trim();
      if (formData.batteryHealth !== "") baseFields.batteryHealth = String(formData.batteryHealth);
      if (formData.faceId) baseFields.faceId = formData.faceId;
      if (formData.simStatus) baseFields.simStatus = formData.simStatus;
    }
    if (isLaptop) {
      baseFields.processor = formData.processor.trim();
      baseFields.ram = formData.ram.trim();
      if (formData.storage) baseFields.storage = formData.storage.trim();
      baseFields.screenSize = formData.screenSize.trim();
      baseFields.graphics = formData.graphics.trim();
    }
    if (isTablet) {
      if (formData.storage) baseFields.storage = String(formData.storage).trim();
      if (formData.year) baseFields.year = formData.year;
      if (formData.connectivity) baseFields.connectivity = formData.connectivity;
      if (formData.screenSize) baseFields.screenSize = formData.screenSize;
    }
    if (isAccessory) {
      baseFields.accessoryType = formData.accessoryType;
      if (formData.compatibility) baseFields.compatibility = formData.compatibility;
      if (formData.accessoryColor) baseFields.color = formData.accessoryColor.trim();
      if (formData.accessoryMaterial) baseFields.material = formData.accessoryMaterial.trim();
    }
    if (isGameConsole) {
      ["consoleType", "edition", "discDrive", "controllersIncluded", "battery", "resolution", "videoOutput", "ram", "screenSize", "year", "connectivity"].forEach((field) => {
        if (formData[field] && formData[field] !== "") baseFields[field] = formData[field];
      });
      if (formData.storage) baseFields.storage = String(formData.storage).trim();
    }
    if (isSmartwatch) {
      if (formData.watchSize) baseFields.watchSize = formData.watchSize;
      if (formData.batteryHealth !== "") baseFields.batteryHealth = String(formData.batteryHealth);
      if (formData.connectivity) baseFields.connectivity = formData.connectivity;
      if (formData.storage) baseFields.storage = String(formData.storage).trim();
      if (formData.year) baseFields.year = formData.year;
    }
    if (isTV) {
      ["tvType", "displayTechnology", "refreshRate", "operatingSystem", "hdr", "hdmiPorts", "usbPorts"].forEach((field) => {
        if (formData[field] && formData[field] !== "") baseFields[field] = formData[field];
      });
      baseFields.smartTV = String(formData.smartTV);
      baseFields.voiceControl = String(formData.voiceControl);
      baseFields.wallMountable = String(formData.wallMountable);
      if (formData.screenSize) baseFields.screenSize = formData.screenSize;
      if (formData.resolution) baseFields.resolution = formData.resolution;
      if (formData.year) baseFields.year = formData.year;
      if (formData.connectivity) baseFields.connectivity = formData.connectivity;
    }
    if (isCar) {
      ["mileage", "bodyType", "fuelType", "transmission", "driveType", "engineSize", "seatingCapacity", "exteriorColor", "interiorColor"].forEach((field) => {
        if (formData[field] && formData[field] !== "") baseFields[field] = formData[field];
      });
      if (formData.year) baseFields.year = formData.year;
    }
    if (isCarSpareParts) {
      [
        "sparePartCategory", "sparePartType", "sparePartBrand", "sparePartPartNumber",
        "sparePartCondition", "sparePartCompatibility", "sparePartVehicleMake",
        "sparePartVehicleModel", "sparePartVehicleYearFrom", "sparePartVehicleYearTo",
        "sparePartPosition", "sparePartSide", "sparePartMaterial", "sparePartColor",
        "sparePartQuantity", "sparePartWarranty", "sparePartNewUsed", "sparePartOriginal", "sparePartOem",
      ].forEach((field) => {
        if (formData[field] !== undefined && formData[field] !== null && String(formData[field]).trim() !== "") {
          baseFields[field] = String(formData[field]).trim();
        }
      });
      if (formData.sparePartBrand) baseFields.brand = formData.sparePartBrand.trim();
      if (formData.sparePartVehicleMake) baseFields.vehicleMake = formData.sparePartVehicleMake;
      if (formData.sparePartVehicleModel) baseFields.vehicleModel = formData.sparePartVehicleModel;
    }

    Object.entries(baseFields).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") form.append(key, value);
    });

    mediaItems.forEach((item) => {
      if (item?.file) form.append("files", item.file);
    });

    return form;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!user) return setShowAuthModal(true);
    if (!token) return setError("You are not authenticated. Please log in again.");

    const imageCount = mediaItems.filter((item) => item.type === "image").length;
    if (imageCount === 0) {
      setError("Please upload at least one image for your ad.");
      setStep(1);
      return;
    }

    if (isLaptop) {
      if (!formData.model.trim()) return setError("Please select a laptop model.");
      const requiredFields = ["processor", "ram", "storage", "screenSize", "graphics"];
      const missing = requiredFields.filter((field) => !String(formData[field] || "").trim());
      if (missing.length > 0) return setError(`Please fill in: ${missing.join(", ")}`);
    }
    if (isTablet && !formData.model.trim()) return setError("Please select a tablet model.");
    if (isAccessory) {
      if (!formData.accessoryType) return setError("Please select an accessory type.");
      if (!formData.brand.trim()) return setError("Please enter the accessory brand.");
    }
    if (isGameConsole && !formData.model.trim()) return setError("Please select a console model.");
    if (isSmartwatch && !formData.model.trim()) return setError("Please select a smartwatch model.");
    if (isTV && !formData.model.trim()) return setError("Please select a TV model.");
    if (isCar && !formData.model.trim()) return setError("Please select a car model.");
    if (isCarSpareParts) {
      if (!formData.sparePartCategory) return setError("Please select a spare parts category.");
      if (!formData.sparePartType) return setError("Please select the spare part type.");
      if (!formData.sparePartVehicleMake) return setError("Please select the vehicle make.");
      if (!formData.sparePartVehicleModel) return setError("Please enter the compatible vehicle model.");
    }

    setIsSubmitting(true);
    try {
      const form = buildProductFormData();
      const data = await createProductWithFiles(form, token);
      if (data?.product) {
        mediaItems.forEach((item) => { if (item.preview) URL.revokeObjectURL(item.preview); });
        navigate("/products");
        return;
      }
      setError(data?.message || "Failed to post ad.");
    } catch (err) {
      console.error("❌ Post ad error:", err);
      setError(err?.response?.data?.message || err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      let result;
      if (authMode === "login") {
        result = await login(authEmail, authPassword);
      } else {
        result = await register({ name: authName, email: authEmail, password: authPassword, phone: authPhone });
      }
      if (result?.success) {
        setShowAuthModal(false);
        setAuthEmail("");
        setAuthPassword("");
        setAuthName("");
        setAuthPhone("");
        setAuthError("");
      } else {
        setAuthError(result?.error || "Authentication failed.");
      }
    } catch (err) {
      setAuthError(err?.message || "Something went wrong.");
    } finally {
      setAuthLoading(false);
    }
  };

  const switchAuthMode = (mode) => { setAuthMode(mode); setAuthError(""); };
  const closeAuthModal = () => { setShowAuthModal(false); setAuthError(""); };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="post-ad-container">
      {/* ============================================================
          LIQUID MIRROR — full-page animated bg + seamless glass card
          ============================================================ */}
      <style>{`
        /* ── Full-page liquid mirror background ─────────── */
        .post-ad-container {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          width: 100%;
          padding: 48px 20px 64px;
          background: linear-gradient(
            135deg,
            #eef4ff 0%,
            #f5f0ff 40%,
            #eaf7ff 70%,
            #f2f8ff 100%
          );
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial, sans-serif;
          color: #1B1B1B;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow-x: hidden;
        }

        /* Animated liquid blobs — fixed to viewport so they float behind scroll */
        .post-ad-container::before {
          content: "";
          position: fixed;
          inset: -20%;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(circle at 8% 15%,  rgba(0,102,204,0.28)   0%, rgba(0,102,204,0.08)  25%, transparent 55%),
            radial-gradient(circle at 92% 60%, rgba(139,92,246,0.24)  0%, rgba(139,92,246,0.07) 25%, transparent 55%),
            radial-gradient(circle at 50% 115%,rgba(6,182,212,0.24)   0%, rgba(6,182,212,0.07)  25%, transparent 55%),
            radial-gradient(circle at 30% 80%, rgba(59,130,246,0.16)  0%, transparent 50%);
          animation: liquid-float 24s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes liquid-float {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          33%      { transform: translate3d(-30px, 24px, 0) scale(1.06); }
          66%      { transform: translate3d(24px, -20px, 0) scale(0.97); }
        }

        /* ── Content column constraining ────────────────── */
        .post-ad-container > * {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 760px;
          box-sizing: border-box;
        }

        /* ── Seamless glass card (each section is a strip) ─ */
        .post-ad-container > h2 {
          margin: 0;
          padding: 32px 32px 8px;
          font-size: 26px;
          font-weight: 700;
          color: #1B1B1B;
          letter-spacing: -0.3px;
          background: linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.45) 100%);
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.85);
          border-bottom: none;
          border-radius: 20px 20px 0 0;
          box-shadow:
            0 12px 40px rgba(31,38,135,0.10),
            inset 0 1px 0 rgba(255,255,255,0.95);
        }

        .post-ad-container > .subtitle {
          margin: 0;
          padding: 0 32px 18px;
          font-size: 14px;
          color: #4b5563;
          background: linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.45) 100%);
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          border-left: 1px solid rgba(255,255,255,0.85);
          border-right: 1px solid rgba(255,255,255,0.85);
        }

        /* ── Step indicator ─────────────────────────────── */
        .step-indicator {
          margin: 0;
          padding: 0 32px 22px;
          display: flex;
          gap: 12px;
          background: linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.45) 100%);
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          border-left: 1px solid rgba(255,255,255,0.85);
          border-right: 1px solid rgba(255,255,255,0.85);
          border-bottom: 1px solid rgba(255,255,255,0.55);
        }
        .step-indicator .step {
          flex: 1;
          padding: 12px 16px;
          background: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 12px;
          backdrop-filter: blur(10px) saturate(180%);
          -webkit-backdrop-filter: blur(10px) saturate(180%);
          display: flex;
          flex-direction: column;
          gap: 3px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .step-indicator .step span {
          font-size: 11px;
          color: #9aa3b2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 700;
        }
        .step-indicator .step strong {
          font-size: 14px;
          color: #64748b;
          font-weight: 600;
        }
        .step-indicator .step.active {
          background: linear-gradient(135deg, rgba(81,170,247,0.25) 0%, rgba(81,170,247,0.10) 100%);
          border-color: rgba(81,170,247,0.55);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.9),
            0 4px 16px rgba(81,170,247,0.20);
        }
        .step-indicator .step.active span,
        .step-indicator .step.active strong { color: #1e6fb8; }
        .step-indicator .step.completed {
          background: linear-gradient(135deg, rgba(81,170,247,0.14) 0%, rgba(81,170,247,0.05) 100%);
          border-color: rgba(81,170,247,0.30);
        }
        .step-indicator .step.completed span,
        .step-indicator .step.completed strong { color: #3d8fd4; }

        /* ── Error banner (glass strip) ─────────────────── */
        .post-ad-container > .error-banner {
          margin: 0;
          padding: 14px 32px;
          font-size: 14px;
          line-height: 1.4;
          color: #b91c1c;
          background: linear-gradient(135deg, rgba(255,235,238,0.80) 0%, rgba(255,205,210,0.55) 100%);
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
          border-left: 1px solid rgba(255,175,180,0.7);
          border-right: 1px solid rgba(255,175,180,0.7);
          border-top: 1px solid rgba(255,175,180,0.6);
          border-bottom: 1px solid rgba(255,175,180,0.5);
          border-radius: 0;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.7);
        }

        /* ── Form (bottom of glass card) ────────────────── */
        .post-ad-container > form {
          margin: 0;
          padding: 20px 32px 32px;
          background: linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.45) 100%);
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.85);
          border-top: none;
          border-radius: 0 0 20px 20px;
          box-shadow:
            0 12px 40px rgba(31,38,135,0.10),
            inset 0 1px 0 rgba(255,255,255,0.6);
          box-sizing: border-box;
        }

        /* ── Form fields — liquid glass ─────────────────── */
        .form-group { margin-bottom: 20px; }
        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #1B1B1B;
          margin-bottom: 6px;
        }
        .form-group input[type="text"],
        .form-group input[type="number"],
        .form-group input[type="tel"],
        .form-group input[type="email"],
        .form-group input[type="password"],
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 10px;
          background: rgba(255,255,255,0.62);
          backdrop-filter: blur(10px) saturate(180%);
          -webkit-backdrop-filter: blur(10px) saturate(180%);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.95),
            0 2px 8px rgba(31,38,135,0.04);
          font-size: 14px;
          color: #1B1B1B;
          outline: none;
          font-family: inherit;
          box-sizing: border-box;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: rgba(81,170,247,0.7);
          background: rgba(255,255,255,0.78);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,1),
            0 0 0 3px rgba(81,170,247,0.18),
            0 4px 14px rgba(31,38,135,0.08);
        }
        .form-group input[type="file"] {
          width: 100%;
          font-size: 13px;
          color: #4b5563;
          padding: 8px 0;
        }
        .form-group .hint {
          display: block;
          font-size: 12px;
          color: #6b7280;
          margin-top: 6px;
          line-height: 1.4;
        }

        /* ── Buttons — liquid glass ─────────────────────── */
        .btn-primary,
        .btn-secondary,
        .btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition:
            transform 0.15s ease,
            box-shadow 0.15s ease,
            background 0.15s ease,
            border-color 0.15s ease;
          border: 1px solid rgba(255,255,255,0.45);
        }
        .btn-primary,
        .btn-secondary {
          background: linear-gradient(135deg, rgba(81,170,247,0.96) 0%, rgba(62,146,220,0.92) 100%);
          color: #FFFFFF;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.4),
            0 4px 16px rgba(81,170,247,0.35);
        }
        .btn-primary:hover:not(:disabled),
        .btn-secondary:hover:not(:disabled) {
          background: linear-gradient(135deg, rgba(62,146,220,0.98) 0%, rgba(45,125,195,0.95) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.5),
            0 8px 24px rgba(81,170,247,0.45);
          transform: translateY(-1px);
        }
        .btn-outline {
          background: linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.38) 100%);
          color: #1B1B1B;
          backdrop-filter: blur(14px) saturate(180%);
          -webkit-backdrop-filter: blur(14px) saturate(180%);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.95),
            0 2px 10px rgba(31,38,135,0.06);
        }
        .btn-outline:hover:not(:disabled) {
          background: linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(239,246,255,0.55) 100%);
          transform: translateY(-1px);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,1),
            0 6px 20px rgba(31,38,135,0.10);
        }
        .btn-primary:disabled,
        .btn-secondary:disabled,
        .btn-outline:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
        .btn-primary:active:not(:disabled),
        .btn-secondary:active:not(:disabled),
        .btn-outline:active:not(:disabled) {
          transform: translateY(0) scale(0.98);
        }

        /* ── Media grid — glass tiles ───────────────────── */
        .media-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }
        .media-item {
          position: relative;
          aspect-ratio: 1;
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.85);
          background: rgba(255,255,255,0.4);
          backdrop-filter: blur(10px) saturate(180%);
          -webkit-backdrop-filter: blur(10px) saturate(180%);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.9),
            0 4px 14px rgba(31,38,135,0.08);
        }
        .media-item img,
        .media-item video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .remove-btn {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(220,38,38,0.92);
          color: #FFFFFF;
          border: 1px solid rgba(255,255,255,0.5);
          cursor: pointer;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          padding: 0;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 2px 8px rgba(220,38,38,0.35);
          transition: transform 0.15s ease;
        }
        .remove-btn:hover { transform: scale(1.08); }
        .video-badge {
          position: absolute;
          bottom: 4px;
          left: 4px;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #1B1B1B;
          padding: 2px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid rgba(255,255,255,0.85);
        }

        /* ── Checkboxes ─────────────────────────────────── */
        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #1B1B1B;
          cursor: pointer;
        }
        .checkbox-group input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: #51aaf7;
          cursor: pointer;
          margin: 0;
        }

        /* ── Step buttons footer ────────────────────────── */
        .step-buttons {
          display: flex;
          gap: 12px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.55);
        }

        /* ── Auth modal — liquid glass ──────────────────── */
        .auth-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11,20,26,0.55);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
        }
        .auth-modal {
          position: relative;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.82) 0%,
            rgba(238,246,255,0.55) 50%,
            rgba(255,255,255,0.72) 100%
          );
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 20px;
          padding: 32px 28px;
          width: 100%;
          max-width: 420px;
          box-shadow:
            0 24px 60px rgba(31,38,135,0.28),
            inset 0 1px 0 rgba(255,255,255,0.95),
            inset 0 -1px 0 rgba(255,255,255,0.25);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial, sans-serif;
          color: #1B1B1B;
          max-height: 90vh;
          overflow-y: auto;
        }
        .auth-modal h2 {
          font-size: 22px;
          font-weight: 700;
          color: #1B1B1B;
          margin: 0 0 6px;
        }
        .auth-modal .auth-subtitle {
          color: #4b5563;
          font-size: 14px;
          margin: 0 0 20px;
        }
        .auth-modal .close-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.45) 100%);
          backdrop-filter: blur(12px) saturate(180%);
          -webkit-backdrop-filter: blur(12px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.9);
          color: #4b5563;
          cursor: pointer;
          font-size: 20px;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.95),
            0 2px 8px rgba(31,38,135,0.08);
          transition: transform 0.15s;
        }
        .auth-modal .close-btn:hover { transform: scale(1.05); }
        .auth-modal .form-group { margin-bottom: 16px; }
        .auth-modal .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #1B1B1B;
          margin-bottom: 6px;
        }
        .auth-modal .form-group input {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 10px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          font-size: 14px;
          color: #1B1B1B;
          outline: none;
          box-sizing: border-box;
          font-family: inherit;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.95);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .auth-modal .form-group input:focus {
          border-color: rgba(81,170,247,0.7);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,1),
            0 0 0 3px rgba(81,170,247,0.18);
        }
        .auth-modal button[type="submit"] {
          width: 100%;
          padding: 13px 24px;
          background: linear-gradient(135deg, rgba(81,170,247,0.96) 0%, rgba(62,146,220,0.92) 100%);
          color: #FFFFFF;
          border: 1px solid rgba(255,255,255,0.45);
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          margin-top: 6px;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.4),
            0 4px 16px rgba(81,170,247,0.35);
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .auth-modal button[type="submit"]:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.5),
            0 8px 24px rgba(81,170,247,0.45);
        }
        .auth-modal button[type="submit"]:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
        .auth-modal .error-banner {
          background: linear-gradient(135deg, rgba(255,235,238,0.85) 0%, rgba(255,205,210,0.6) 100%);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,175,180,0.75);
          color: #b91c1c;
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 14px;
          font-size: 13px;
          line-height: 1.4;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .auth-modal .auth-footer {
          text-align: center;
          margin-top: 16px;
          color: #4b5563;
          font-size: 14px;
        }
        .auth-modal .auth-footer span {
          color: #1e6fb8;
          font-weight: 700;
          cursor: pointer;
        }
        .auth-modal .auth-footer span:hover { text-decoration: underline; }

        /* ── Reduced motion ─────────────────────────────── */
        @media (prefers-reduced-motion: reduce) {
          .post-ad-container::before { animation: none !important; }
          .btn-primary,
          .btn-secondary,
          .btn-outline,
          .remove-btn,
          .auth-modal .close-btn,
          .auth-modal button[type="submit"] {
            transition: none !important;
          }
          .btn-primary:hover:not(:disabled),
          .btn-secondary:hover:not(:disabled),
          .btn-outline:hover:not(:disabled),
          .remove-btn:hover,
          .auth-modal .close-btn:hover,
          .auth-modal button[type="submit"]:hover:not(:disabled) {
            transform: none !important;
          }
        }
      `}</style>

      <h2>Post Free Ad</h2>
      <p className="subtitle">Reach thousands of buyers across Ghana — it only takes a minute.</p>

      <div className="step-indicator">
        <div className={`step ${step === 1 ? "active" : "completed"}`}>
          <span>Step 1</span>
          <strong>Basic Details</strong>
        </div>
        <div className={`step ${step === 2 ? "active" : ""}`}>
          <span>Step 2</span>
          <strong>Additional Details</strong>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={handleSubmit}>
        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleCategoryChange} required>
                <option value="cars">🚗 Cars</option>
                <option value="carSpareParts">🔧 Car Spare Parts</option>
                <option value="phones">📱 Phones</option>
                <option value="laptops">💻 Laptops</option>
                <option value="tablets">📲 Tablets</option>
                <option value="accessories">🎧 Accessories</option>
                <option value="gameConsoles">🎮 Game Consoles</option>
                <option value="smartwatches">⌚ Smartwatches</option>
                <option value="tvs">📺 TVs</option>
                <option value="electronics">📺 Electronics</option>
              </select>
            </div>

            {isCarSpareParts && (
              <div style={{
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.85)",
                borderRadius: "12px",
                padding: "16px",
                marginBottom: "20px",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), 0 4px 14px rgba(31,38,135,0.06)",
              }}>
                <h3 style={{ margin: "0 0 6px", fontSize: "16px", color: "#1B1B1B" }}>🔧 Car Spare Parts</h3>
                <p style={{ margin: 0, color: "#4b5563", fontSize: "13px" }}>
                  Select the type of vehicle spare part you are selling.
                </p>
              </div>
            )}

            {isAccessory && (
              <div className="form-group">
                <label>Accessory Type *</label>
                <select name="accessoryType" value={formData.accessoryType} onChange={handleChange} required>
                  <option value="">Select accessory</option>
                  {ACCESSORY_TYPES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            )}

            {isLaptop && (
              <div className="form-group">
                <label>Laptop Brand *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {LAPTOP_BRANDS.map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            {isTablet && (
              <div className="form-group">
                <label>Tablet Brand *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {TABLET_BRANDS.map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            {isGameConsole && (
              <div className="form-group">
                <label>Console Brand *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {["Sony", "Microsoft", "Nintendo", "Valve", "ASUS", "Lenovo", "AYANEO", "Logitech", "Steam Deck", "Other"].map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            {isSmartwatch && (
              <div className="form-group">
                <label>Smartwatch Brand *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {["Apple", "Samsung", "Garmin", "Fitbit", "Huawei", "Xiaomi", "Amazfit", "Suunto", "Polar", "Other"].map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            {isTV && (
              <div className="form-group">
                <label>TV Brand *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {["Samsung", "LG", "Sony", "TCL", "Hisense", "Philips", "Panasonic", "Toshiba", "Sharp", "Skyworth", "JVC", "Haier", "Xiaomi", "Roku", "Vizio", "Other"].map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            {isCar && (
              <div className="form-group">
                <label>Car Brand (Make) *</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select brand</option>
                  {["Toyota", "Honda", "Ford", "Chevrolet", "Nissan", "Hyundai", "Kia", "Volkswagen", "Mercedes-Benz", "BMW", "Audi", "Lexus", "Subaru", "Mazda", "Jeep", "Land Rover", "Porsche", "Ferrari", "Lamborghini", "Rolls-Royce", "Bentley", "Maserati", "Jaguar", "Volvo", "Alfa Romeo", "Fiat", "Citroën", "Peugeot", "Renault", "Dacia", "Mitsubishi", "Suzuki", "Daihatsu", "Isuzu", "Hino", "Other"].map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Ad Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder={
                  isCarSpareParts ? "e.g. Genuine Toyota Corolla Front Brake Pads"
                    : isAccessory ? "e.g. Original Apple 20W Charger"
                    : isGameConsole ? "e.g. PlayStation 5 Digital Edition"
                    : isSmartwatch ? "e.g. Apple Watch Series 9 GPS"
                    : isTV ? 'e.g. Samsung 55" Neo QLED 4K Smart TV'
                    : isCar ? "e.g. 2022 Toyota Corolla LE"
                    : "e.g. iPhone 15 Pro Max 256GB"
                }
                maxLength={200}
                required
              />
            </div>

            <div className="form-group">
              <label>Price (GH₵) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Location *</label>
              <select value={selectedCountry} onChange={handleCountryChange} style={{ marginBottom: "8px" }}>
                {countries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
              <select value={selectedRegion} onChange={handleRegionChange} style={{ marginBottom: "8px" }}>
                <option value="">Select Region</option>
                {regions.map((region) => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
              <select value={selectedCity} onChange={handleCityChange} disabled={!selectedRegion}>
                <option value="">Select City</option>
                {selectedRegion &&
                  citiesByRegion[selectedRegion]?.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
              </select>
              <span className="hint">
                Your ad will appear as: <strong>{formData.location}</strong>
              </span>
            </div>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="sellerName"
                value={formData.sellerName}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="sellerPhone"
                value={formData.sellerPhone}
                onChange={handleChange}
                placeholder="054 123 4567"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="8"
                maxLength={10000}
                placeholder={
                  isCarSpareParts ? "Describe the spare part, compatible vehicles, condition, OEM information, installation details, etc. (max 10,000 characters)"
                    : isAccessory ? "Describe the accessory, compatibility, condition, what's included, etc. (max 10,000 characters)"
                    : isGameConsole ? "Describe the console, condition, included games/accessories, etc. (max 10,000 characters)"
                    : isSmartwatch ? "Describe the smartwatch, condition, battery life, included strap, etc. (max 10,000 characters)"
                    : isTV ? "Describe the TV, screen quality, smart features, connectivity, included accessories, etc. (max 10,000 characters)"
                    : isCar ? "Describe the car, condition, features, maintenance history, etc. (max 10,000 characters)"
                    : "Describe your item in detail – condition, features, what's included, etc. (max 10,000 characters)"
                }
              />
              <span className="hint">{formData.description.length}/10000</span>
            </div>

            <div className="form-group">
              <label>Upload Images *</label>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleFileChange}
              />
              <span className="hint">Upload up to 5 images. At least 1 image is required.</span>
            </div>

            <div className="form-group">
              <label>Upload Video</label>
              <input
                type="file"
                accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                onChange={handleVideoChange}
              />
              <span className="hint">Optional. MP4, MOV, AVI or WEBM. Maximum 50MB.</span>
            </div>

            {mediaItems.length > 0 && (
              <div className="media-grid">
                {mediaItems.map((item, index) => (
                  <div key={`${item.file.name}-${index}`} className="media-item">
                    <button type="button" className="remove-btn" onClick={() => removeMedia(index)}>✕</button>
                    {item.type === "video" ? (
                      <video src={item.preview} muted playsInline controls />
                    ) : (
                      <img src={item.preview} alt={`Preview ${index + 1}`} />
                    )}
                    {item.type === "video" && <span className="video-badge">Video</span>}
                  </div>
                ))}
              </div>
            )}

            <button type="button" className="btn-primary" onClick={goToNextStep} style={{ width: "100%" }}>
              Next: Additional Details →
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            {isCarSpareParts && (
              <AutoSpareParts formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isLaptop && (
              <LaptopForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isTablet && (
              <TabletForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isGameConsole && (
              <GameConsoleForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isSmartwatch && (
              <AppleWatchForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isTV && (
              <TVForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isCar && (
              <CarForm formData={formData} handleChange={handleChange} handleCheckboxChange={handleCheckboxChange} errors={{}} />
            )}
            {isAccessory && (
              <AccessoriesForm formData={formData} handleChange={handleChange} />
            )}

            {isPhone && (
              <>
                <div className="form-group">
                  <label>Storage</label>
                  <select value="" onChange={handleStorageChange}>
                    <option value="">Select storage</option>
                    {["16GB", "32GB", "64GB", "128GB", "256GB", "512GB", "1TB", "2TB"].map((storage) => (
                      <option key={storage} value={storage}>{storage}</option>
                    ))}
                  </select>
                  {selectedStorage.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                      {selectedStorage.map((storage) => (
                        <span key={storage} style={{
                          display: "inline-flex", alignItems: "center", gap: "7px",
                          padding: "6px 12px",
                          background: "linear-gradient(135deg, rgba(81,170,247,0.20) 0%, rgba(81,170,247,0.08) 100%)",
                          border: "1px solid rgba(81,170,247,0.45)",
                          borderRadius: "999px",
                          color: "#1e6fb8", fontSize: "13px", fontWeight: "600",
                          backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9)",
                        }}>
                          {storage}
                          <button type="button" onClick={() => removeStorage(storage)} style={{
                            border: "none", background: "transparent", color: "#1e6fb8",
                            cursor: "pointer", padding: "0", fontSize: "16px",
                            lineHeight: "1", fontWeight: "700",
                          }}>×</button>
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="hint">Select all storage options that apply.</span>
                </div>

                <div className="form-group">
                  <label>Color</label>
                  <select value="" onChange={handleColorChange}>
                    <option value="">Select color</option>
                    {phoneColors.map((color) => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                  {selectedColors.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                      {selectedColors.map((color) => (
                        <span key={color} style={{
                          display: "inline-flex", alignItems: "center", gap: "7px",
                          padding: "6px 12px",
                          background: "linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.45) 100%)",
                          border: "1px solid rgba(255,255,255,0.9)",
                          borderRadius: "999px",
                          color: "#374151", fontSize: "13px", fontWeight: "600",
                          backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.95)",
                        }}>
                          {color}
                          <button type="button" onClick={() => removeColor(color)} style={{
                            border: "none", background: "transparent", color: "#374151",
                            cursor: "pointer", padding: "0", fontSize: "16px",
                            lineHeight: "1", fontWeight: "700",
                          }}>×</button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Battery Health (%)</label>
                  <input type="number" name="batteryHealth" value={formData.batteryHealth} onChange={handleChange} placeholder="e.g. 85" min="0" max="100" />
                </div>

                <div className="form-group">
                  <label>SIM Status</label>
                  <select name="simStatus" value={formData.simStatus} onChange={handleChange}>
                    <option value="">Select SIM status</option>
                    <option value="SIM Unlocked">SIM Unlocked</option>
                    <option value="eSIM Unlocked">eSIM Unlocked</option>
                    <option value="Locked">Locked</option>
                    <option value="Bypass">Bypass</option>
                    <option value="Not Available">Not Available</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Face ID</label>
                  <select name="faceId" value={formData.faceId} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="Working">Working</option>
                    <option value="Not Working">Not Working</option>
                    <option value="Not Available">Not Available</option>
                  </select>
                </div>
              </>
            )}

            {!isPhone && !isLaptop && !isTablet && !isAccessory && !isGameConsole &&
             !isSmartwatch && !isTV && !isCar && !isCarSpareParts && (
              <>
                <div className="form-group">
                  <label>Brand</label>
                  <input type="text" name="brand" value={formData.brand} onChange={handleChange} placeholder="Brand" />
                </div>
                <div className="form-group">
                  <label>Model</label>
                  <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="Model" />
                </div>
                <div className="form-group">
                  <label>Color</label>
                  <input type="text" name="color" value={formData.color} onChange={handleChange} placeholder="Color" />
                </div>
              </>
            )}

            {!isAccessory && (
              <>
                <div className="form-group">
                  <label>Condition</label>
                  <select name="condition" value={formData.condition} onChange={handleChange}>
                    {CONDITIONS.map((condition) => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Warranty Period</label>
                  <select name="warranty" value={formData.warranty} onChange={handleChange}>
                    <option value="">No warranty</option>
                    <option value="1 week">1 week</option>
                    <option value="2 weeks">2 weeks</option>
                    <option value="3 weeks">3 weeks</option>
                    <option value="1 month">1 month</option>
                    <option value="3 months">3 months</option>
                    <option value="6 months">6 months</option>
                    <option value="1 year">1 year</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Negotiation</label>
              <label className="checkbox-group">
                <input type="checkbox" name="negotiation" checked={formData.negotiation} onChange={handleCheckboxChange} />
                <span>Price is negotiable</span>
              </label>
            </div>

            <div className="form-group">
              <label>Swap Accepted</label>
              <label className="checkbox-group">
                <input type="checkbox" name="swapAccepted" checked={formData.swapAccepted} onChange={handleCheckboxChange} />
                <span>I accept trades / swaps</span>
              </label>
            </div>

            <div className="step-buttons">
              <button type="button" className="btn-outline" onClick={goToPreviousStep} disabled={isSubmitting}>
                ← Back
              </button>
              <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ flex: 2 }}>
                {isSubmitting ? "Publishing..." : "Publish Ad →"}
              </button>
            </div>
          </>
        )}
      </form>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="auth-overlay" onClick={closeAuthModal}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close-btn" onClick={closeAuthModal}>&times;</button>
            <h2>{authMode === "login" ? "Welcome Back 👋" : "Join KN Classifieds 🚀"}</h2>
            <p className="auth-subtitle">
              {authMode === "login" ? "Login to publish your ad" : "Create an account to publish your ad"}
            </p>
            {authError && <div className="error-banner">{authError}</div>}
            <form onSubmit={handleAuthSubmit}>
              {authMode === "register" && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" value={authName} onChange={(e) => setAuthName(e.target.value)} placeholder="John Doe" required />
                </div>
              )}
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} placeholder="your@email.com" required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} placeholder={authMode === "login" ? "Enter your password" : "Min 6 characters"} required minLength="6" />
              </div>
              {authMode === "register" && (
                <div className="form-group">
                  <label>Phone (optional)</label>
                  <input type="tel" value={authPhone} onChange={(e) => setAuthPhone(e.target.value)} placeholder="054 123 4567" />
                </div>
              )}
              <button type="submit" disabled={authLoading}>
                {authLoading
                  ? authMode === "login" ? "Logging in..." : "Creating account..."
                  : authMode === "login" ? "Log In →" : "Create Account →"}
              </button>
            </form>
            <div className="auth-footer">
              {authMode === "login" ? (
                <>No account? <span onClick={() => switchAuthMode("register")}>Create free account</span></>
              ) : (
                <>Already have an account? <span onClick={() => switchAuthMode("login")}>Sign in</span></>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostAd;