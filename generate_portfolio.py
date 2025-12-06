"""
Generate interleaved portfolio items with first 12 visible and rest hidden
"""

# Define image data for all three categories
items_data = []

# Product, Branding, Food - interleaved
categories = ['product', 'branding', 'food']
titles = {
    'product': ['Product', 'Studio product photography', 'product'],
    'branding': ['Branding', 'Creative brand visuals', 'branding'],
    'food': ['Food', 'Artistic food photography', 'food']
}

# Generate interleaved items (Product 1, Branding 1, Food 1, Product 2, Branding 2, Food 2, etc.)
for i in range(1, 11):
    for category in categories:
        item_num = f"{i:02d}"
        folder = titles[category][2]
        title = titles[category][0]
        desc = titles[category][1]
        
        # First 12 items visible, rest hidden
        item_index = (i - 1) * 3 + categories.index(category)
        hidden_class = " portfolio-hidden" if item_index >= 12 else ""
        
        html = f'''              <div class="col-lg-4 col-md-6 portfolio-item isotope-item filter-{category}{hidden_class}">
                <div class="portfolio-content h-100">
                  <img src="/assets/img/portfolio/{folder}/ayatsalih-{folder}-{'photography' if category != 'branding' else 'visual'}-{item_num}.jpg" class="img-fluid" alt="">
                  <div class="portfolio-info">
                    <h4>{title}</h4>
                    <p>{desc}</p>
                    <a href="/assets/img/portfolio/{folder}/ayatsalih-{folder}-{'photography' if category != 'branding' else 'visual'}-{item_num}.jpg" data-gallery="portfolio-gallery-{category}" class="glightbox preview-link" title="View full image">
                      <i class="bi bi-zoom-in"></i>
                    </a>
                  </div>
                </div>
              </div>
'''
        items_data.append(html)

# Write to file
with open('portfolio_items_complete.html', 'w', encoding='utf-8') as f:
    f.write('\n'.join(items_data))

print(f"Generated {len(items_data)} portfolio items")
print(f"First 12 items are visible, {len(items_data) - 12} items are hidden")
