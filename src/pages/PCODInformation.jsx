import { useState } from 'react'

function PCODInformation({ onBack }) {
  const [expandedSection, setExpandedSection] = useState(null)

  const sections = [
    {
      id: 'what-is-pcod',
      title: "What is PCOD?",
      content: "Polycystic Ovarian Disease (PCOD) is a common endocrine disorder characterized by a hormonal imbalance in women of reproductive age. In a normal menstrual cycle, the ovaries release a fully matured egg every month. However, in PCOD, due to the overproduction of male hormones (androgens), the eggs do not mature fully and instead form multiple tiny, fluid-filled sacs or cysts along the outer edge of the ovaries. This hormonal shift is closely linked to insulin resistance, where the body's cells do not respond effectively to insulin. This causes the pancreas to produce excess insulin, which further stimulates the ovaries to secrete more androgens. This biochemical loop triggers classic symptoms such as irregular periods, weight gain, acne, hirsutism (excess hair growth), and hair thinning. Because PCOD is heavily influenced by environmental and lifestyle factors, it is highly manageable."
    },
    {
      id: 'symptoms',
      title: "Symptoms",
      content: "Irregular Periods: Delayed, infrequent, or unusually heavy menstrual cycles.\n\nWeight Management Issues: Sudden weight gain (especially around the abdomen) and difficulty losing it.\n\nSkin Problems: Persistent acne (jawline/chin) and darkening of skin around the neck creases.\n\nExcess Body Hair (Hirsutism): Unwanted dark hair growth on the face, chest, or back.\n\nHair Thinning: Significant hair fall and thinning on the scalp (male-pattern baldness).\n\nFatigue & Mood Swings: Constant tiredness and low energy due to hormonal fluctuations."
    },
    {
      id: 'causes',
      title: "Causes",
      content: "Hormonal Imbalance: The ovaries produce higher-than-normal levels of androgens (male hormones), which stops the eggs from maturing and releasing properly.\n\nInsulin Resistance: The body struggles to use insulin efficiently. This causes high insulin levels in the blood, which signals the ovaries to produce even more androgens.\n\nGenetic Factors: A family history of PCOD, irregular periods, or diabetes increases the risk, suggesting a genetic link.\n\nPoor Diet & Lifestyle: High intake of refined carbs, junk food, and a sedentary lifestyle (lack of physical activity) aggravates insulin resistance and hormone levels.\n\nLow-Grade Inflammation: Women with PCOD often have low-grade, chronic inflammation that triggers the ovaries to produce excess androgens.\n\nChronic Stress: High stress releases cortisol, which disturbs the delicate balance of reproductive hormones."
    },
    {
      id: 'risk-factors',
      title: "Risk Factors",
      content: "Genetics: Family history of PCOD, PCOS, or Type 2 diabetes.\n\nObesity: Unhealthy or high Body Mass Index (BMI).\n\nSedentary Lifestyle: Lack of regular physical activity and prolonged sitting.\n\nPoor Diet: High intake of processed foods, refined carbs, and sugar.\n\nChronic Stress: Constant high stress that disturbs the endocrine system.\n\nSleep Disturbances: Poor or irregular sleep cycles that affect hormone regulation."
    },
    {
      id: 'diagnosis',
      title: "Diagnosis",
      content: "Diagnosing PCOD involves a clinical evaluation based on a combination of medical history and diagnostic tests. Doctors look for irregular menstrual patterns and visible symptoms like acne or excess body hair during a physical exam. The diagnosis is typically confirmed using a pelvic ultrasound, which detects enlarged ovaries with multiple small cysts (often described as a \"string of pearls\" appearance). Additionally, blood tests are conducted to check for elevated androgen (male hormone) levels and to evaluate blood sugar or insulin resistance. Early diagnosis is important for effective management."
    },
    {
      id: 'treatment',
      title: "Treatment & Management",
      content: "Dietary Changes: Eat a low-sugar, low-carb diet rich in fiber and protein to control insulin levels.\n\nRegular Exercise: Aim for 30 minutes of daily activity (cardio, strength training, or yoga) to improve metabolism.\n\nWeight Control: Reducing even 5% to 10% of total body weight significantly restores normal period cycles.\n\nStress & Sleep Management: Prioritize 7–8 hours of sound sleep and practice meditation to lower stress hormones (cortisol).\n\nHormonal Medications: Use doctor-prescribed pills to regularize menstrual cycles if natural lifestyle updates need support.\n\nSymptomatic Treatment: Targeted therapies or skin treatments to reduce severe acne and scalp hair fall."
    },
    {
      id: 'foods-to-avoid',
      title: "Foods to Avoid Eating",
      content: "Refined Carbohydrates: White bread, pizza dough, maida, white rice, and regular pasta (yeh insulin levels ko bohot jaldi badhate hain).\n\nSugary Treats & Beverages: Soft drinks, packed juices, chocolates, cakes, sweets, aur sweets snacks.\n\nProcessed & Fast Foods: Fried foods, chips, burgers, and ready-to-eat packaged meals.\n\nRed & Processed Meats: Hot dogs, sausages, bacon, and excess red meat (yeh inflammation badhate hain).\n\nTrans Fats & Unhealthy Oils: Margarine, commercial bakery goods, and reused vegetable oils.\n\nExcess Dairy & Refined Soy: High amounts of full-fat dairy or processed soy products (kuch cases me yeh hormones ko upset kar sakte hain)."
    },
    {
      id: 'when-to-see-doctor',
      title: "When to See a Doctor",
      content: "You should see a doctor if you experience periods that are consistently delayed by more than 35 days, or if you miss your cycles for several months in a row. It is also important to seek medical guidance if you notice sudden, unexplained weight gain, severe jawline acne, or unexpected dark hair growth on your face and body. Additionally, if you develop dark, velvety patches of skin around your neck or face persistent pelvic pain, a healthcare professional can help run the necessary tests to check your hormone levels and plan the right management strategy."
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">PCOD Information</h1>
        <p className="text-gray-600">Learn about PCOD symptoms, causes, and management</p>
      </div>

      <div className="bg-gray-100 rounded-2xl p-6 mb-8 border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Understanding PCOD</h2>
        <p className="text-gray-600">Knowledge is power. Learn about PCOD to better manage your health.</p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 transition-all duration-300"
            >
              <span className="text-lg font-semibold text-gray-900">{section.title}</span>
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
                {['symptoms', 'causes', 'risk-factors', 'treatment', 'foods-to-avoid'].includes(section.id) ? (
                  <div className="space-y-3">
                    {section.content.split('\n\n').map((item, index) => (
                      <div key={index}>
                        <span className="font-semibold text-gray-900">{item.split(':')[0]}:</span>
                        <span className="text-gray-600 ml-1">{item.split(':')[1]}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">{section.content}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PCODInformation
