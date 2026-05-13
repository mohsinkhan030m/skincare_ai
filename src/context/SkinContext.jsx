import { createContext, useState, useEffect, useContext } from 'react';
import { productsDatabase } from '../data/products';

const SkinContext = createContext();

export function useSkin() {
  return useContext(SkinContext);
}

export function SkinProvider({ children }) {
  const [simulatedCondition, setSimulatedCondition] = useState('Acne');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [recommendedRoutine, setRecommendedRoutine] = useState(null);
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedAnalysis = localStorage.getItem('derma_analysis');
    const savedRoutine = localStorage.getItem('derma_routine');
    const savedProducts = localStorage.getItem('derma_products');

    if (savedAnalysis) setAnalysisResult(JSON.parse(savedAnalysis));
    if (savedRoutine) setRecommendedRoutine(JSON.parse(savedRoutine));
    if (savedProducts) setRecommendedProducts(JSON.parse(savedProducts));
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (analysisResult) {
      localStorage.setItem('derma_analysis', JSON.stringify(analysisResult));
      localStorage.setItem('derma_routine', JSON.stringify(recommendedRoutine));
      localStorage.setItem('derma_products', JSON.stringify(recommendedProducts));
    }
  }, [analysisResult, recommendedRoutine, recommendedProducts]);

  const generateRecommendations = (condition) => {
    let result = {};
    let routine = { morning: [], night: [] };
    let matchingProducts = [];

    // Filter products based on condition
    matchingProducts = productsDatabase.filter(p => p.skinType.includes(condition) || p.skinType.includes("All"));
    
    // Sort slightly to show premium/best ones first or just take a slice
    matchingProducts = matchingProducts.sort(() => 0.5 - Math.random()).slice(0, 8); // Top 8 recommended

    if (condition === 'Acne') {
      result = {
        oilLevel: 85,
        acneLevel: 75,
        drynessLevel: 20,
        explanation: "Based on detected active breakouts and high sebum levels, we recommend a routine focused on deep cleansing, gentle exfoliation (BHA), and oil-free hydration to clear pores without stripping your skin."
      };
      routine = {
        morning: [
          productsDatabase.find(p => p.id === 1) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 5) || matchingProducts.find(p => p.type === 'serum'),
          productsDatabase.find(p => p.id === 8) || matchingProducts.find(p => p.type === 'moisturizer'),
          productsDatabase.find(p => p.id === 13) || matchingProducts.find(p => p.type === 'sunscreen'),
        ],
        night: [
          productsDatabase.find(p => p.id === 1) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 14) || matchingProducts.find(p => p.type === 'treatment'),
          productsDatabase.find(p => p.id === 8) || matchingProducts.find(p => p.type === 'moisturizer'),
        ]
      };
    } else if (condition === 'Dry') {
      result = {
        oilLevel: 15,
        acneLevel: 10,
        drynessLevel: 90,
        explanation: "Your skin appears highly dehydrated with a compromised barrier. We recommend a deeply nourishing routine rich in ceramides, hyaluronic acid, and gentle formulas to restore moisture."
      };
      routine = {
        morning: [
          productsDatabase.find(p => p.id === 2) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 6) || matchingProducts.find(p => p.type === 'serum'),
          productsDatabase.find(p => p.id === 9) || matchingProducts.find(p => p.type === 'moisturizer'),
          productsDatabase.find(p => p.id === 12) || matchingProducts.find(p => p.type === 'sunscreen'),
        ],
        night: [
          productsDatabase.find(p => p.id === 2) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 17) || matchingProducts.find(p => p.type === 'treatment'),
          productsDatabase.find(p => p.id === 9) || matchingProducts.find(p => p.type === 'moisturizer'),
        ]
      };
    } else {
      // Oily
      result = {
        oilLevel: 90,
        acneLevel: 30,
        drynessLevel: 10,
        explanation: "High oil production detected. To prevent congestion while maintaining a healthy glow, your routine focuses on lightweight, non-comedogenic hydration and sebum-controlling ingredients."
      };
      routine = {
        morning: [
          productsDatabase.find(p => p.id === 3) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 5) || matchingProducts.find(p => p.type === 'serum'),
          productsDatabase.find(p => p.id === 8) || matchingProducts.find(p => p.type === 'moisturizer'),
          productsDatabase.find(p => p.id === 11) || matchingProducts.find(p => p.type === 'sunscreen'),
        ],
        night: [
          productsDatabase.find(p => p.id === 3) || matchingProducts.find(p => p.type === 'cleanser'),
          productsDatabase.find(p => p.id === 7) || matchingProducts.find(p => p.type === 'serum'),
          productsDatabase.find(p => p.id === 19) || matchingProducts.find(p => p.type === 'moisturizer'),
        ]
      };
    }

    setAnalysisResult(result);
    setRecommendedRoutine(routine);
    setRecommendedProducts(matchingProducts);
  };

  const clearData = () => {
    setAnalysisResult(null);
    setRecommendedRoutine(null);
    setRecommendedProducts([]);
    localStorage.removeItem('derma_analysis');
    localStorage.removeItem('derma_routine');
    localStorage.removeItem('derma_products');
  };

  return (
    <SkinContext.Provider value={{
      simulatedCondition,
      setSimulatedCondition,
      analysisResult,
      recommendedRoutine,
      recommendedProducts,
      generateRecommendations,
      clearData
    }}>
      {children}
    </SkinContext.Provider>
  );
}
