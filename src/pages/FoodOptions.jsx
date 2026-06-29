import { useState } from 'react'

function FoodOptions({ onBack }) {
  const [expandedSection, setExpandedSection] = useState(null)

  const mealSections = [
    {
      id: 'breakfast',
      title: "Breakfast Options (The Foundation)",
      icon: "🍳",
      description: "The primary goal of a PCOD-friendly breakfast is to prevent morning insulin spikes and provide sustained energy through high protein, healthy fats, and complex carbohydrates.",
      categories: [
        {
          name: "🌱 Vegetarian",
          items: [
            "High-Protein Cheela Platter: Besan (gram flour), moong dal, or oats cheela stuffed with low-fat grated paneer, finely chopped spinach, and onions.",
            "Vegetable Oats/Daliya Upma: Rolled oats or broken wheat cooked with a high ratio of high-fiber vegetables (peas, carrots, beans, bell peppers) and topped with a spoonful of roasted peanuts or cashews for healthy fats.",
            "Spiced Tofu Scramble with Toast: Crumbled tofu sautéed with turmeric, onions, tomatoes, and green chilies, served alongside one slice of 100% whole-grain or sourdough toast.",
            "Greek Yogurt Parfait: Unsweetened, plain Greek yogurt layered with a handful of berries (blueberries/strawberries), a sprinkle of chia seeds, flaxseeds, and a few crushed walnuts."
          ]
        },
        {
          name: "🍳 Non-Vegetarian",
          items: [
            "Loaded Veggie Omelet: Two whole eggs whisked with a generous handful of spinach, mushrooms, tomatoes, and capsicum, cooked in a minimal amount of olive oil or ghee.",
            "Avocado and Boiled Egg Toast: One slice of toasted multigrain sourdough topped with mashed avocado, lime juice, and two sliced hard-boiled eggs, seasoned with black pepper.",
            "Egg White and Oats Savory Pancake: Whisked egg whites blended with ground oats and chopped herbs, cooked lightly on a pan for a quick, lean protein punch."
          ]
        }
      ]
    },
    {
      id: 'lunch-dinner',
      title: "Main Meals: Lunch & Dinner",
      icon: "🍽️",
      description: "Main meals should follow the \"Plate Method\": 50% low-starch fibrous vegetables, 25% lean protein, and 25% complex carbohydrates.",
      categories: [
        {
          name: "🌱 Vegetarian",
          items: [
            "The Classic Indian Balanced Thali: One multigrain roti (made from jowar, bajra, or ragi) or a small portion of brown/red rice, paired with a large bowl of legumes (rajma, black chana, or whole moong dal) and a seasonal green vegetable (like bhindi, tinda, or lauki).",
            "Paneer/Tofu Stir-Fry with Quinoa: Cubes of paneer or organic tofu tossed with broccoli, mushrooms, baby corn, and bell peppers in a light soy-ginger sauce, served over a bed of fluffy quinoa.",
            "Thick Lentil Soup (Sambar/Dal) with Side Salad: A large comforting bowl of mixed dal or vegetable sambar, accompanied by a big fresh salad plate consisting of cucumbers, carrots, and beetroot dressed with lemon juice."
          ]
        },
        {
          name: "🍳 Non-Vegetarian",
          items: [
            "Herb-Grilled Chicken Breast: Lean chicken breast marinated in herbs, garlic, and lemon, grilled or baked, served alongside a side of roasted asparagus, zucchini, and a small sweet potato mash.",
            "Omega-3 Rich Fish Curry: Salmon, mackerel, or pomfret cooked in a light coconut or tomato-based gravy, paired with a small portion of unpolished brown rice or cauliflower rice.",
            "Minced Chicken/Turkey Stir-Fry: Lean minced meat cooked with finely chopped vegetables and served wrapped in fresh lettuce leaves for a satisfying low-carb meal."
          ]
        }
      ]
    },
    {
      id: 'snacks',
      title: "Healthy Mid-Meal Snacks",
      icon: "🥜",
      description: "Snacking in PCOD should focus on steadying blood sugar levels between meals, preventing intense sugar cravings later in the day.",
      categories: [
        {
          name: "🌱 Vegetarian",
          items: [
            "Roasted Herbs Makhana (Foxnuts): Foxnuts dry-roasted with a pinch of turmeric, black pepper, and rock salt (a great low-calorie crunchy alternative to chips).",
            "Power Seed & Nut Mix: A pre-portioned handful of raw almonds, walnuts, pumpkin seeds, and sunflower seeds (rich in magnesium and zinc, which help regulate hormones).",
            "Sprouts and Peanut Chaat: Steamed moong and black chana sprouts mixed with chopped onions, tomatoes, green chilies, coriander, and a squeeze of fresh lime.",
            "Hummus with Raw Vegetable Sticks: Homemade chickpea hummus served with crunchy cucumber, carrot, and celery sticks."
          ]
        },
        {
          name: "🍳 Non-Vegetarian",
          items: [
            "Boiled Egg Whites with Pepper: Three hard-boiled egg whites sprinkled with black pepper and roasted cumin powder.",
            "Shredded Chicken Salad: Leftover shredded boiled chicken mixed with diced cucumbers, bell peppers, a dash of olive oil, and apple cider vinegar dressing."
          ]
        }
      ]
    },
    {
      id: 'drinks',
      title: "Thermogenic & Hormone-Balancing Drinks",
      icon: "🥤",
      description: "Hydration plays a massive role in flushing out toxins and improving metabolic functions in PCOD.",
      categories: [
        {
          name: "Recommended Drinks",
          items: [
            "Spearmint Tea: Consumed twice a day, this is highly celebrated for its anti-androgenic properties, directly helping reduce facial hair growth and hormonal acne.",
            "Apple Cider Vinegar (ACV) Elixir: One tablespoon of organic ACV with \"the mother\" diluted in a glass of warm water, taken 15 minutes before lunch or dinner to dramatically improve insulin sensitivity.",
            "Cinnamon-Infused Water: Water boiled with a small stick of Ceylon cinnamon and cooled. Cinnamon helps naturally regulate blood glucose levels.",
            "Masala Chaas (Buttermilk): Diluted curd churned with roasted cumin powder, mint leaves, and rock salt, acting as an excellent cooling probiotic for gut health.",
            "Matcha or High-Quality Green Tea: Packed with powerful antioxidants (EGCG) that fight the low-grade chronic inflammation typical in PCOD bodies."
          ]
        }
      ]
    }
  ]

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId)
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-700 hover:text-gray-900 transition-colors mb-4 font-semibold text-lg"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Food Options for PCOD</h1>
        <p className="text-gray-600">Discover PCOD-friendly meal ideas and nutrition tips</p>
      </div>

      <div className="bg-gray-100 rounded-2xl p-6 mb-8 border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Nutrition Guide</h2>
        <p className="text-gray-600">Eating right can help manage PCOD symptoms effectively.</p>
      </div>

      <div className="space-y-4">
        {mealSections.map((section) => (
          <div key={section.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <span className="text-3xl">{section.icon}</span>
                <span className="text-lg font-semibold text-gray-900">{section.title}</span>
              </div>
              <svg
                className={`w-6 h-6 text-gray-600 transition-transform duration-300 ${
                  expandedSection === section.id ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {expandedSection === section.id && (
              <div className="p-5 bg-white border-t border-gray-100">
                <p className="text-gray-600 mb-6 italic">{section.description}</p>
                <div className="space-y-6">
                  {section.categories.map((category, catIndex) => (
                    <div key={catIndex} className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                      <h4 className="font-bold text-gray-900 mb-3 text-lg">{category.name}</h4>
                      <ul className="space-y-3">
                        {category.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start text-gray-700">
                            <span className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Tips for Healthy Eating</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💧</span>
            <p className="text-gray-600">Drink plenty of water throughout the day</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🍽️</span>
            <p className="text-gray-600">Eat smaller, frequent meals</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🥗</span>
            <p className="text-gray-600">Include vegetables in every meal</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🚫</span>
            <p className="text-gray-600">Limit processed and sugary foods</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodOptions
