/* ===== ROBLOX STUDIO — part 2: interfaces, client–server, data, game systems, publishing ===== */
U('roblox', 'User Interfaces (GUI)', [
  [
    'ScreenGui Basics',
    `On-screen menus live in a <b>ScreenGui</b> inside <b>StarterGui</b>. Each player gets a copy in their PlayerGui when they spawn. Add Frames, TextLabels, TextButtons and ImageLabels inside it.`,
    `Put ScreenGuis in StarterGui.`,
  ],
  [
    'UDim2: Scale and Offset',
    `GUI sizes and positions use <b>UDim2</b>: (scaleX, offsetX, scaleY, offsetY). Scale is a fraction of the screen (0–1); offset is pixels. Use scale so menus fit phones and big screens.`,
    `Use Scale so the UI fits every screen.`,
    `local frame = script.Parent.Frame
frame.Size = UDim2.new(0.5, 0, 0.3, 0)        -- half the width, 30% of the height
frame.Position = UDim2.fromScale(0.25, 0.35)  -- centred-ish`,
  ],
  [
    'AnchorPoint',
    `AnchorPoint decides which point of a GUI object sits at its Position. AnchorPoint (0.5, 0.5) with Position (0.5, 0, 0.5, 0) perfectly centres an object.`,
    `AnchorPoint 0.5,0.5 makes centring easy.`,
  ],
  [
    'TextLabels and Fonts',
    `TextLabel shows text. Set Text, TextColor3, TextScaled (auto size), Font/FontFace and RichText for <b>bold</b> and coloured words. Keep text large enough to read on phones.`,
    `TextScaled keeps text readable on small screens.`,
  ],
  [
    'TextButtons',
    `A TextButton runs code when clicked or tapped with the Activated event (works for mouse, touch and gamepad).`,
    `Use Activated, not MouseButton1Click, for every device.`,
    `local button = script.Parent
button.Activated:Connect(function()
	button.Text = "Clicked!"
end)`,
  ],
  [
    'ImageLabels and ImageButtons',
    `Show pictures with ImageLabel and clickable pictures with ImageButton. Upload images through the Asset Manager and paste the rbxassetid into the Image property.`,
    `ImageButtons make picture buttons.`,
  ],
  [
    'Making UI Look Good',
    `Add <b>UICorner</b> for rounded corners, <b>UIStroke</b> for outlines, <b>UIGradient</b> for colour fades and <b>UIPadding</b> for space inside. Small touches make menus feel professional.`,
    `UICorner and UIStroke make modern menus.`,
  ],
  [
    'Layouts: UIListLayout and UIGridLayout',
    `UIListLayout stacks items in a row or column automatically; UIGridLayout makes grids (great for inventories and shops). UIAspectRatioConstraint keeps shapes from stretching.`,
    `Layouts arrange items for you.`,
  ],
  [
    'Showing Player Stats',
    `A LocalScript can show the player's coins and update when they change.`,
    `Listen to .Changed to keep UI up to date.`,
    `local player = game.Players.LocalPlayer
local coins = player:WaitForChild("leaderstats"):WaitForChild("Coins")
local label = script.Parent

local function refresh()
	label.Text = "Coins: " .. coins.Value
end
refresh()
coins.Changed:Connect(refresh)`,
  ],
  [
    'A Health Bar',
    `Resize a bar Frame to match the Humanoid's health percentage.`,
    `Size the bar by Health / MaxHealth.`,
    `local player = game.Players.LocalPlayer
local bar = script.Parent.Bar
local function hook(character)
	local humanoid = character:WaitForChild("Humanoid")
	humanoid.HealthChanged:Connect(function(hp)
		bar.Size = UDim2.fromScale(hp / humanoid.MaxHealth, 1)
	end)
end
player.CharacterAdded:Connect(hook)
if player.Character then hook(player.Character) end`,
  ],
  [
    'Opening and Closing Menus',
    `Toggle a frame's Visible property from a button to open and close menus.`,
    `Visible true/false opens and closes menus.`,
    `local openButton = script.Parent.OpenShop
local shop = script.Parent.ShopFrame
openButton.Activated:Connect(function()
	shop.Visible = not shop.Visible
end)`,
  ],
  [
    'Tweening UI',
    `TweenService works on GUI too — slide menus in, fade buttons and bounce rewards.`,
    `Animated menus feel polished.`,
    `local TweenService = game:GetService("TweenService")
local frame = script.Parent.Popup
frame.Position = UDim2.fromScale(0.5, 1.5)
TweenService:Create(frame, TweenInfo.new(0.4, Enum.EasingStyle.Back), { Position = UDim2.fromScale(0.5, 0.5) }):Play()`,
  ],
  [
    'BillboardGuis',
    `A <b>BillboardGui</b> shows UI floating above a part or character — name tags, health bars over enemies, shop signs. It always faces the camera.`,
    `BillboardGuis float above objects.`,
  ],
  [
    'SurfaceGuis',
    `A <b>SurfaceGui</b> draws UI on the face of a part — screens, signs, scoreboards and interactive panels in the world.`,
    `SurfaceGuis put screens on parts.`,
  ],
  [
    'Designing for Mobile',
    `Over half of Roblox players use phones or tablets. Make buttons big (at least about 40 pixels), keep important UI away from screen edges and the jump button, and test with the Device Emulator in the Test tab.`,
    `Test your UI in the Device Emulator.`,
  ],
  [
    'Notifications and Messages',
    `Show short messages with a label that fades away, or use StarterGui:SetCore("SendNotification", ...) from a LocalScript for a built-in pop-up.`,
    `Short feedback messages guide players.`,
    `game:GetService("StarterGui"):SetCore("SendNotification", {
	Title = "Achievement!",
	Text = "You found the secret room",
	Duration = 4,
})`,
  ],
  [
    'Loading Screens',
    `A loading screen hides the world while it loads. ReplicatedFirst runs LocalScripts first; use ContentProvider:PreloadAsync for important assets, then fade the screen out.`,
    `ReplicatedFirst runs before everything else.`,
  ],
  [
    'Accessibility in UI',
    `Use high contrast, readable fonts, text that scales, and do not rely on colour alone. Add icons with words, and let players change settings like music volume.`,
    `Readable UI helps every player.`,
  ],
  [
    'Project: A Shop Menu',
    `Build a shop: an Open button, a frame with a UIGridLayout of item buttons showing name and price, a Close button, rounded corners and a slide-in tween. (You will make buying work in the next unit.)`,
    `A complete, good-looking menu.`,
  ],
  [
    'Project: An Inventory Bar',
    `Build a bottom bar with 5 slots (UIListLayout) that highlights the selected slot when the player presses keys 1–5.`,
    `UI + input = an inventory.`,
  ],
]);

U('roblox', 'Client, Server & RemoteEvents', [
  [
    'Server and Client',
    `A Roblox game runs on a <b>server</b> (Roblox's computer) and many <b>clients</b> (each player's device). <b>Scripts</b> run on the server; <b>LocalScripts</b> run on one player's device.`,
    `Scripts = server; LocalScripts = one player's device.`,
  ],
  [
    'Where Scripts Go',
    `Server Scripts: ServerScriptService. LocalScripts: StarterPlayerScripts, StarterCharacterScripts, StarterGui or tools. Shared ModuleScripts and RemoteEvents: ReplicatedStorage. Server-only items: ServerStorage.`,
    `Put each script where it can run.`,
  ],
  [
    'Filtering Enabled',
    `Changes a LocalScript makes (for example, colouring a part) are only seen by that player. Only the server can change things for everyone. This protects games from cheaters.`,
    `Client changes stay on that client.`,
  ],
  [
    'Never Trust the Client',
    `Exploiters can run their own code on their device and send any message to your server. The server must check everything: does the player have enough coins? Are they close enough to the shop? Is the cooldown over?`,
    `The server decides; the client only asks.`,
  ],
  [
    'RemoteEvents',
    `A <b>RemoteEvent</b> in ReplicatedStorage sends messages between client and server. The client calls FireServer; the server listens with OnServerEvent (the first argument is always the player).`,
    `OnServerEvent always receives the player first.`,
    `-- LocalScript (client)
local remote = game.ReplicatedStorage:WaitForChild("BuyItem")
remote:FireServer("Sword")

-- Script (server)
local remote = game.ReplicatedStorage.BuyItem
remote.OnServerEvent:Connect(function(player, itemName)
	print(player.Name .. " wants to buy " .. tostring(itemName))
end)`,
  ],
  [
    'Server to Client Messages',
    `The server can message one client with FireClient or everyone with FireAllClients; the client listens with OnClientEvent.`,
    `FireAllClients announces to everyone.`,
    `-- Server
game.ReplicatedStorage.Announce:FireAllClients("Round starting in 10 seconds!")

-- Client
game.ReplicatedStorage.Announce.OnClientEvent:Connect(function(message)
	print(message)
end)`,
  ],
  [
    'RemoteFunctions',
    `A <b>RemoteFunction</b> lets the client ask the server a question and wait for an answer.`,
    `RemoteFunctions return a value.`,
    `-- Server
game.ReplicatedStorage.GetPrice.OnServerInvoke = function(player, item)
	local prices = { Sword = 100, Shield = 75 }
	return prices[item]
end

-- Client
local price = game.ReplicatedStorage.GetPrice:InvokeServer("Sword")
print("A sword costs", price)`,
  ],
  [
    'A Safe Shop Purchase',
    `The server checks the price and the player's coins before giving the item.`,
    `Check money on the server, not the client.`,
    `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local PRICES = { Sword = 100 }

ReplicatedStorage.BuyItem.OnServerEvent:Connect(function(player, itemName)
	local price = PRICES[itemName]
	if not price then return end                      -- unknown item
	local coins = player.leaderstats.Coins
	if coins.Value < price then return end             -- not enough money
	coins.Value -= price
	ServerStorage.Items[itemName]:Clone().Parent = player.Backpack
end)`,
  ],
  [
    'Rate Limiting Remotes',
    `Stop players spamming remotes by remembering when each player last used one.`,
    `Cooldowns on the server stop spam.`,
    `local lastUse = {}
remote.OnServerEvent:Connect(function(player)
	local now = os.clock()
	if lastUse[player] and now - lastUse[player] < 1 then return end
	lastUse[player] = now
	-- do the action
end)`,
  ],
  [
    'Checking Arguments',
    `Exploiters can send any value. Use typeof() to check types and sensible limits before using arguments.`,
    `Validate every value from the client.`,
    `remote.OnServerEvent:Connect(function(player, amount)
	if typeof(amount) ~= "number" or amount ~= amount or amount < 1 or amount > 10 then
		return  -- ignore bad input (amount ~= amount catches NaN)
	end
end)`,
  ],
  [
    'BindableEvents',
    `<b>BindableEvents</b> send messages between scripts on the SAME side (server to server or client to client).`,
    `Bindables connect scripts on the same side.`,
  ],
  [
    'Replication: What Players See',
    `Things in Workspace and ReplicatedStorage are copied (replicated) to clients. ServerStorage and ServerScriptService are never sent to clients — keep secret items and code there.`,
    `ServerStorage is invisible to players.`,
  ],
  [
    'Network Ownership',
    `For smooth physics, Roblox lets a nearby player's device simulate unanchored parts (network ownership). Important parts can be set to server ownership with part:SetNetworkOwner(nil).`,
    `SetNetworkOwner(nil) keeps physics on the server.`,
  ],
  [
    'Client-Side Effects',
    `Visual-only effects (camera shake, UI animations, local sounds) belong on the client — they feel instant and don't load the server.`,
    `Do visual effects on the client.`,
  ],
  [
    'Module Patterns for Bigger Games',
    `Organise big games with ModuleScripts for each system (Shop, Rounds, Data) and a few small scripts that require them. This keeps code readable and reusable.`,
    `One module per system keeps big games tidy.`,
  ],
  [
    'Project: A Click-to-Collect Button',
    `Make a UI button that fires a RemoteEvent; the server adds 1 coin with a 0.5-second cooldown per player and the UI updates from leaderstats.`,
    `Client asks, server checks, UI shows.`,
  ],
]);

U('roblox', 'Saving Data (DataStores)', [
  [
    'Why Save Data?',
    `Without saving, coins and levels reset when a player leaves. <b>DataStoreService</b> saves data on Roblox's servers so progress is still there next time.`,
    `DataStores keep progress between sessions.`,
  ],
  [
    'Turning On Studio Access',
    `To test saving in Studio, open Game Settings → Security and enable <b>Studio Access to API Services</b>. The game must be published first.`,
    `Publish and enable API access to test saving in Studio.`,
  ],
  [
    'GetDataStore',
    `Get a data store by name. Each player is usually saved under a key such as "Player_" plus their UserId (which never changes, unlike their name).`,
    `Use UserId as the key — names can change.`,
    `local DataStoreService = game:GetService("DataStoreService")
local coinStore = DataStoreService:GetDataStore("CoinsV1")`,
  ],
  [
    'Loading with GetAsync',
    `Load data when the player joins. Always wrap it in pcall because the request can fail.`,
    `Always use pcall around data requests.`,
    `local ok, saved = pcall(function()
	return coinStore:GetAsync("Player_" .. player.UserId)
end)
if ok then
	coins.Value = saved or 0
else
	warn("Could not load data for " .. player.Name)
end`,
  ],
  [
    'Saving with SetAsync',
    `Save when the player leaves.`,
    `Save when players leave.`,
    `game.Players.PlayerRemoving:Connect(function(player)
	local ok, err = pcall(function()
		coinStore:SetAsync("Player_" .. player.UserId, player.leaderstats.Coins.Value)
	end)
	if not ok then warn(err) end
end)`,
  ],
  [
    'UpdateAsync: Safer Saving',
    `<b>UpdateAsync</b> reads the old value and returns a new one in one step — safer when the same key might be written from two servers.`,
    `UpdateAsync avoids overwriting newer data.`,
    `coinStore:UpdateAsync("Player_" .. player.UserId, function(old)
	return (old or 0) + 10
end)`,
  ],
  [
    'Saving Tables',
    `Save several values at once in a table: coins, level, inventory. Data stores save tables of strings, numbers and booleans (not parts or other Instances).`,
    `Save tables of simple values — never Instances.`,
    `local data = {
	Coins = player.leaderstats.Coins.Value,
	Level = player.leaderstats.Level.Value,
	Inventory = { "Sword", "Shield" },
}
coinStore:SetAsync("Player_" .. player.UserId, data)`,
  ],
  [
    'BindToClose',
    `When a server shuts down, PlayerRemoving may not finish. <b>game:BindToClose</b> gives your code time to save everyone.`,
    `BindToClose saves data before shutdown.`,
    `game:BindToClose(function()
	for _, player in ipairs(game.Players:GetPlayers()) do
		pcall(function()
			coinStore:SetAsync("Player_" .. player.UserId, player.leaderstats.Coins.Value)
		end)
	end
end)`,
  ],
  [
    'Auto-Saving',
    `Save every few minutes in case of crashes — but not too often, because data stores have request limits per server.`,
    `Autosave every few minutes, not every second.`,
    `task.spawn(function()
	while true do
		task.wait(180)
		for _, player in ipairs(game.Players:GetPlayers()) do
			pcall(function() saveData(player) end)
		end
	end
end)`,
  ],
  [
    'Data Limits and Retries',
    `Each key can hold a limited amount of data (currently a few megabytes) and each server has a request budget. If a request fails, wait and retry a few times instead of giving up — or spamming.`,
    `Retry failed saves calmly.`,
  ],
  [
    'OrderedDataStore Leaderboards',
    `An <b>OrderedDataStore</b> stores numbers you can sort — perfect for a global leaderboard of top players across all servers.`,
    `OrderedDataStores power global leaderboards.`,
    `local wins = DataStoreService:GetOrderedDataStore("Wins")
local pages = wins:GetSortedAsync(false, 10)
for rank, entry in ipairs(pages:GetCurrentPage()) do
	print(rank, entry.key, entry.value)
end`,
  ],
  [
    'Versioning Your Data',
    `Include a version number in saved tables or the store name (CoinsV1, CoinsV2). When your data format changes, you can upgrade old saves safely.`,
    `Version your data before changing its shape.`,
  ],
  [
    'Session Locking',
    `Professional games prevent the same player's data being loaded on two servers at once (for example when teleporting quickly). Community libraries such as ProfileStore handle this for you.`,
    `Libraries can handle tricky data problems.`,
  ],
  [
    'MemoryStoreService',
    `<b>MemoryStoreService</b> is fast, temporary storage shared by all servers — useful for matchmaking queues and live events, but not for permanent saves.`,
    `MemoryStores are fast but temporary.`,
  ],
  [
    'Data Privacy',
    `Only save what your game needs. Never save or show private information. Roblox has rules about personal data — follow the Creator Terms and community standards.`,
    `Save game data, not personal data.`,
  ],
  [
    'Project: Saving Coins',
    `Combine leaderstats, GetAsync on join, SetAsync on leave, BindToClose and an autosave loop so coins survive leaving and rejoining.`,
    `Your game now remembers players.`,
  ],
]);

U('roblox', 'Game Systems', [
  [
    'A Round System',
    `Many games loop: intermission → round → results. A server script controls the state and tells clients the time left.`,
    `A round loop keeps games repeating.`,
    `local status = game.ReplicatedStorage.Status  -- a StringValue
while true do
	for i = 15, 1, -1 do
		status.Value = "Intermission: " .. i
		task.wait(1)
	end
	status.Value = "Round in progress!"
	task.wait(60)
	status.Value = "Round over!"
	task.wait(5)
end`,
  ],
  [
    'Teleporting Players',
    `Move a character by setting its HumanoidRootPart CFrame, or use character:PivotTo(). Use this to send players to the arena at the start of a round.`,
    `PivotTo moves a whole character safely.`,
    `local function teleport(player, cframe)
	local character = player.Character
	if character then
		character:PivotTo(cframe)
	end
end`,
  ],
  [
    'Currency and Rewards',
    `Give rewards for actions: coins for collecting items, XP for winning rounds. Keep all money changes on the server.`,
    `Rewards keep players coming back.`,
  ],
  [
    'Levels and XP',
    `Store XP and Level in leaderstats. When XP reaches the amount needed (for example Level × 100), level up and reset XP.`,
    `Level up when XP reaches a target.`,
    `local function addXP(player, amount)
	local stats = player.leaderstats
	stats.XP.Value += amount
	while stats.XP.Value >= stats.Level.Value * 100 do
		stats.XP.Value -= stats.Level.Value * 100
		stats.Level.Value += 1
	end
end`,
  ],
  [
    'Weapons and Hit Detection',
    `A sword can use Touched while swinging, while a blaster uses raycasting from the server. Always check hits and damage on the server, and add cooldowns.`,
    `Damage must be decided on the server.`,
  ],
  [
    'NPCs',
    `An NPC is a character model with a Humanoid that is not controlled by a player. Make one with the Rig Builder (Avatar tab) and give it scripts.`,
    `The Rig Builder makes NPC characters.`,
  ],
  [
    'Pathfinding',
    `<b>PathfindingService</b> finds a route around obstacles so NPCs can walk to a target.`,
    `PathfindingService lets NPCs walk around walls.`,
    `local PathfindingService = game:GetService("PathfindingService")
local npc = workspace.NPC
local humanoid = npc.Humanoid
local path = PathfindingService:CreatePath()
path:ComputeAsync(npc.HumanoidRootPart.Position, workspace.Goal.Position)
if path.Status == Enum.PathStatus.Success then
	for _, waypoint in ipairs(path:GetWaypoints()) do
		humanoid:MoveTo(waypoint.Position)
		humanoid.MoveToFinished:Wait()
	end
end`,
  ],
  [
    'Enemy AI: Chasing',
    `A simple enemy finds the nearest player within range and moves towards them every half second.`,
    `Simple AI: find the nearest player and move toward them.`,
    `local npc = script.Parent
local humanoid = npc.Humanoid
while true do
	local nearest, best = nil, 60
	for _, player in ipairs(game.Players:GetPlayers()) do
		local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
		if root then
			local d = (root.Position - npc.HumanoidRootPart.Position).Magnitude
			if d < best then nearest, best = root, d end
		end
	end
	if nearest then humanoid:MoveTo(nearest.Position) end
	task.wait(0.5)
end`,
  ],
  [
    'Dialogue',
    `Use ProximityPrompts and a UI to show NPC conversations, with choices that call RemoteEvents. Roblox also has a simple built-in Dialog object for chat bubbles.`,
    `NPC dialogue brings worlds to life.`,
  ],
  [
    'Quests',
    `A quest system tracks goals (collect 10 apples, defeat 3 slimes) per player, shows progress in the UI and gives a reward when complete.`,
    `Quests give players clear goals.`,
  ],
  [
    'Vehicles',
    `Use a VehicleSeat with HingeConstraints as motors on the wheels, or start from the Roblox vehicle templates. A VehicleSeat gives Throttle and Steer values from the driver's input.`,
    `VehicleSeats read the driver's input.`,
  ],
  [
    'Doors with Keys',
    `Check whether the player has a Key tool in their Backpack or Character before opening a door — a classic puzzle-game system.`,
    `Check inventory before opening doors.`,
  ],
  [
    'Badges',
    `Award a <b>badge</b> for achievements with BadgeService. Create badges on the Creator Hub first.`,
    `Badges reward achievements.`,
    `local BadgeService = game:GetService("BadgeService")
local BADGE_ID = 0  -- your badge id
local function award(player)
	local ok, has = pcall(BadgeService.UserHasBadgeAsync, BadgeService, player.UserId, BADGE_ID)
	if ok and not has then
		pcall(BadgeService.AwardBadge, BadgeService, player.UserId, BADGE_ID)
	end
end`,
  ],
  [
    'Sound Effects in Scripts',
    `Play a sound when something happens: clone a Sound into a part and call :Play(). Short, clear sounds make actions feel satisfying.`,
    `Sounds give actions feedback.`,
    `local sound = Instance.new("Sound")
sound.SoundId = "rbxassetid://YOUR_SOUND_ID"
sound.Parent = workspace.Coin
sound:Play()`,
  ],
  [
    'Camera Effects',
    `From a LocalScript, shake the camera, zoom the field of view for speed, or move it along a path for cutscenes with CameraType Scriptable and tweens.`,
    `Camera effects add drama.`,
  ],
  [
    'Physics Toys',
    `Use constraints and forces: LinearVelocity for jetpacks, AlignOrientation to stay upright, explosions with the Explosion object. Physics makes games feel alive.`,
    `Constraints and forces make physics fun.`,
  ],
  [
    'Teleporting Between Places',
    `One experience can have many places (lobby, levels). Use <b>TeleportService</b> to send players to another place in the same experience.`,
    `TeleportService moves players between places.`,
  ],
  [
    'Optimising Your Game',
    `Fewer parts, simpler collisions, StreamingEnabled, and avoiding expensive loops every frame keep games smooth, especially on phones.`,
    `Optimise for phones — most players use them.`,
  ],
  [
    'Project: Coin Rush',
    `Make a round-based game: players teleport to an arena, coins spawn randomly for 60 seconds, the player with the most coins wins and gets a badge.`,
    `Combine rounds, coins and rewards.`,
  ],
  [
    'Project: Tower Defense Prototype',
    `Enemies (NPCs) follow waypoints with MoveTo, players click to place towers that damage the nearest enemy in range. Start small and add features one at a time.`,
    `Big games grow from small prototypes.`,
  ],
]);

U('roblox', 'Publishing & Monetization', [
  [
    'Making Your Game Public',
    `In Game Settings, set the experience to Public when it's ready. Add a clear name, a description that explains the game in one sentence, the right genre and supported devices.`,
    `A clear description helps players choose your game.`,
  ],
  [
    'Icons and Thumbnails',
    `The icon (square) and thumbnails (screenshots or videos) are the first thing players see. Show real gameplay, bright colours and readable text.`,
    `Great thumbnails get more players.`,
  ],
  [
    'Experience Guidelines and Maturity',
    `Fill in the Maturity & Compliance questionnaire honestly so your experience gets the right content label and reaches the right audience.`,
    `Accurate content labels are required.`,
  ],
  [
    'Robux',
    `<b>Robux</b> is Roblox's virtual currency. Players buy it with real money; creators earn it when players buy passes or items in their games.`,
    `Creators earn Robux from purchases in their games.`,
  ],
  [
    'Game Passes',
    `A <b>game pass</b> is a one-time purchase that gives a permanent perk (double coins, VIP area). Create it on the Creator Hub, then check ownership with MarketplaceService.`,
    `Game passes are bought once and kept forever.`,
    `local MarketplaceService = game:GetService("MarketplaceService")
local PASS_ID = 0  -- your game pass id
game.Players.PlayerAdded:Connect(function(player)
	local ok, owns = pcall(MarketplaceService.UserOwnsGamePassAsync, MarketplaceService, player.UserId, PASS_ID)
	if ok and owns then
		print(player.Name .. " has the VIP pass")
	end
end)`,
  ],
  [
    'Prompting a Purchase',
    `Show the purchase window from a LocalScript or server with PromptGamePassPurchase.`,
    `Always let the player choose to buy.`,
    `local MarketplaceService = game:GetService("MarketplaceService")
script.Parent.Activated:Connect(function()
	MarketplaceService:PromptGamePassPurchase(game.Players.LocalPlayer, PASS_ID)
end)`,
  ],
  [
    'Developer Products',
    `<b>Developer products</b> can be bought many times (100 coins, a revive). The server must handle them in MarketplaceService.ProcessReceipt and return PurchaseGranted only after giving the item.`,
    `Return PurchaseGranted only after giving the item.`,
    `local MarketplaceService = game:GetService("MarketplaceService")
MarketplaceService.ProcessReceipt = function(receipt)
	local player = game.Players:GetPlayerByUserId(receipt.PlayerId)
	if not player then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	player.leaderstats.Coins.Value += 100
	return Enum.ProductPurchaseDecision.PurchaseGranted
end`,
  ],
  [
    'Fair Monetization',
    `Good games are fun without paying. Sell cosmetics, convenience and extras — not unfair power. Never trick players (especially young players) into spending.`,
    `Fair games earn trust — and more players.`,
  ],
  [
    'Premium Payouts',
    `Roblox pays creators Robux based on how much time Roblox Premium subscribers spend in their experiences — another reason to make games people enjoy for a long time.`,
    `Engaging games earn Premium Payouts.`,
  ],
  [
    'Developer Exchange (DevEx)',
    `Eligible creators can exchange earned Robux for real money through the Developer Exchange program. Requirements (age, account standing and minimum Robux) change over time — check the current rules on the Creator Hub.`,
    `Check DevEx rules on the Creator Hub.`,
  ],
  [
    'Analytics',
    `The Creator Hub shows analytics: how many players join, how long they stay, where they quit and which devices they use. Use this data to decide what to improve.`,
    `Data shows what to improve.`,
  ],
  [
    'Retention: Why Players Return',
    `Players return for progress, friends, new content and daily rewards. Regular updates, events and a clear goal keep a community growing.`,
    `Updates and goals bring players back.`,
  ],
  [
    'Advertising and Discovery',
    `Roblox offers sponsored ads, and good thumbnails, titles and friends playing together help discovery. A fun first five minutes matters most.`,
    `The first five minutes decide if players stay.`,
  ],
  [
    'Localization',
    `Roblox can automatically translate your game's text for players in other languages, and you can review translations on the Creator Hub. Reaching more languages reaches more players.`,
    `Translations open your game to the world.`,
  ],
  [
    'Updating a Live Game',
    `Test updates in a separate place or in Studio, publish, then use "Restart servers" (or let old servers close) so everyone gets the new version. Keep notes of what changed.`,
    `Test before every update.`,
  ],
  [
    'Project: Launch Day Checklist',
    `Before launch: test on phone, PC and tablet; check saving; set icon, thumbnails, description and content questionnaire; make the game public; invite friends to play together.`,
    `A checklist prevents launch-day mistakes.`,
  ],
]);

U('roblox', 'Safety, Debugging & Careers', [
  [
    'Roblox Community Standards',
    `Every experience must follow the Roblox Community Standards and Terms of Use: no harassment, scams, inappropriate content or misleading games. Read them on the Roblox website before publishing.`,
    `Follow the Community Standards.`,
  ],
  [
    'Keeping Players Safe',
    `Use Roblox's built-in chat (TextChatService) which filters messages, and filter any text players create with TextService. Never ask players for personal information.`,
    `All player text must be filtered.`,
  ],
  [
    'Account Security for Creators',
    `Turn on 2-step verification, never share your password or .ROBLOSECURITY cookie, ignore "free Robux" offers and be careful with plugins and models from unknown creators.`,
    `Free-Robux offers are always scams.`,
  ],
  [
    'Plugins',
    `Plugins add tools to Studio (for example building helpers). Install only well-reviewed plugins from trusted creators, because plugins can modify your game.`,
    `Only install trusted plugins.`,
  ],
  [
    'Reading Errors in Output',
    `Output shows the script, line number and error. "attempt to index nil" means you used something that doesn't exist — often a misspelled name or something not loaded yet (use WaitForChild).`,
    `"attempt to index nil" usually means a missing object.`,
  ],
  [
    'print Debugging',
    `Add print() lines to see which code runs and what values are. Remove them when the bug is fixed.`,
    `Print values to see what really happens.`,
  ],
  [
    'Breakpoints and the Debugger',
    `Click left of a line number to add a <b>breakpoint</b>. When the game reaches it, it pauses so you can inspect variables in the Watch window and step through line by line.`,
    `Breakpoints pause code so you can look inside.`,
  ],
  [
    'The Developer Console',
    `Press <b>F9</b> while playing (also in a live game) to open the Developer Console: client and server logs, memory, network and script performance.`,
    `F9 opens the Developer Console.`,
  ],
  [
    'Script Performance',
    `The MicroProfiler (Ctrl+F6) and the Script Profiler show what slows your game. Avoid heavy work every frame, and disconnect events you no longer need.`,
    `Profile before optimising.`,
  ],
  [
    'Common Beginner Bugs',
    `Forgetting to anchor parts; using a LocalScript where a Script is needed (or the reverse); changing things on the client and wondering why others can't see them; misspelled names; missing task.wait in loops.`,
    `Most bugs are in this list.`,
  ],
  [
    'Version History',
    `Studio keeps version history of published places — you can restore an older version if something breaks. Saving copies before big changes is a professional habit.`,
    `Version history can undo disasters.`,
  ],
  [
    'Learning from Templates and Docs',
    `Open Roblox's official templates and read their scripts. The Documentation has tutorials and a reference page for every class, property, event and function.`,
    `Reading good code is a great teacher.`,
  ],
  [
    'The Developer Forum',
    `The Roblox Developer Forum (DevForum) is where creators share tutorials, ask questions and get help. Search before asking, and share what you tried.`,
    `Search the DevForum when stuck.`,
  ],
  [
    'Working in a Team',
    `Big Roblox games are made by teams: builders, scripters, UI designers, animators, modellers and sound designers. Team Create, clear naming and comments make teamwork smooth.`,
    `Clear names and comments help teams.`,
  ],
  [
    'Careers from Roblox',
    `Skills from Roblox lead to careers in game design, programming, 3D art, UI/UX and community management. Many Roblox creators go on to work in games and tech.`,
    `Roblox skills transfer to real careers.`,
  ],
  [
    'Building a Portfolio',
    `Keep a portfolio of your best experiences, scripts and builds with screenshots and short videos. Explain what you made and what you learned.`,
    `Show what you built — and what you learned.`,
  ],
  [
    'Beyond Roblox',
    `Luau skills make it easier to learn other languages (Lua, Python, JavaScript), and Roblox building skills help with Blender, Unity, Godot and Unreal Engine.`,
    `What you learn here works everywhere.`,
  ],
  [
    'Ethics in Game Design',
    `Design games that are fun and fair: no dark patterns, no gambling-style tricks for children, respectful content and clear prices. Players trust creators who treat them well.`,
    `Fair design builds trust.`,
  ],
  [
    'Your First Week Plan',
    `Day 1: Studio and parts. Day 2: building a scene. Day 3: first scripts. Day 4: kill bricks and checkpoints. Day 5: leaderstats and coins. Day 6: a simple UI. Day 7: publish an obby for friends.`,
    `Seven days to your first published game.`,
  ],
  [
    'Final Project: Your Own Experience',
    `Design and publish your own experience: write a one-page plan (goal, core loop, controls, rewards), build a small playable version, test with friends, then improve it in updates.`,
    `Plan small, publish, then improve.`,
  ],
]);
