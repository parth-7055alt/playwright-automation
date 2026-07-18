
const{test,expect}=require('@playwright/test'); // Import function

test('open terotam website and check title',async({page})=> 
{
 await page.goto("https://customer.terotam.com/user/login")
 await expect(page).toHaveTitle('TeroTAM Customer Portal');
}
)