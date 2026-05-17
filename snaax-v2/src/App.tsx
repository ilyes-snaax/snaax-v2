                    <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover ring-2 ring-white" />
                  </div>
                  <span className="text-[10px] font-medium truncate w-16 text-center" style={{ color: C.dark }}>{user.name.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Create Post Bar */}
        <div className="px-4 py-3 mt-2" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full" />
            <button onClick={() => navigate('createPost')} className="flex-1 px-4 py-2.5 rounded-full text-sm text-left transition-colors hover:bg-gray-50" style={{ backgroundColor: C.bg, color: C.gray }}>
              {t.whatsOnMind}
            </button>
            <button onClick={() => navigate('createPost')} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#fef3f0' }}>
              <Image className="w-5 h-5" style={{ color: C.green }} />
            </button>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-2 mt-2">
          {DEMO_POSTS.map(post => {
            const user = getUser(post.userId);
            const isLiked = likedPosts.has(post.id);
            const isSaved = savedPosts.has(post.id);
            return (
              <div key={post.id} style={{ backgroundColor: C.white }}>
                <div className="flex items-center gap-3 p-4">
                  <img src={user.avatar} alt="" className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-bold" style={{ color: C.dark }}>{user.name}</p>
                    <div className="flex items-center gap-1">
                      <p className="text-xs" style={{ color: C.gray }}>{post.time}</p>
                      {post.location && <><MapPin className="w-3 h-3" style={{ color: C.gray }} /><span className="text-xs" style={{ color: C.gray }}>{post.location}</span></>}
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100">
                    <MoreHorizontal className="w-5 h-5" style={{ color: C.gray }} />
                  </button>
                </div>
                <p className="px-4 pb-3 text-sm leading-relaxed" style={{ color: C.dark }}>{post.content}</p>
                {post.image && <img src={post.image} alt="" className="w-full h-64 object-cover" />}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-6">
                    <button onClick={() => handleLike(post.id)} className="flex items-center gap-1.5 transition-colors">
                      <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} style={{ color: isLiked ? C.red : C.gray }} />
                      <span className="text-xs font-medium" style={{ color: isLiked ? C.red : C.gray }}>{post.likes + (isLiked ? 1 : 0)}</span>
                    </button>
                    <button className="flex items-center gap-1.5">
                      <MessageCircle className="w-5 h-5" style={{ color: C.gray }} />
                      <span className="text-xs font-medium" style={{ color: C.gray }}>{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-1.5">
                      <Repeat2 className="w-5 h-5" style={{ color: C.gray }} />
                      <span className="text-xs font-medium" style={{ color: C.gray }}>{post.shares}</span>
                    </button>
                  </div>
                  <button onClick={() => handleSave(post.id)}>
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} style={{ color: isSaved ? C.primary : C.gray }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>

        {/* Side Menu */}
        {showMenu && (
          <div className="fixed inset-0 z-[60] flex">
            <div className="w-3/4 max-w-sm h-full overflow-y-auto" style={{ backgroundColor: C.white }}>
              <div className="p-4 border-b" style={{ borderColor: C.border }}>
                <div className="flex items-center justify-between mb-4">
                  <button onClick={() => setShowMenu(false)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
                    <X className="w-5 h-5" style={{ color: C.dark }} />
                  </button>
                  <span className="font-black text-xl" style={{ color: C.dark }}>SnaaX</span>
                </div>
                <div className="flex items-center gap-3">
                  <img src={currentUser.avatar} alt="" className="w-14 h-14 rounded-full" />
                  <div>
                    <p className="font-bold" style={{ color: C.dark }}>{currentUser.name}</p>
                    <p className="text-sm" style={{ color: C.gray }}>@{currentUser.username}</p>
                  </div>
                </div>
              </div>

              <div className="py-2">
                {[
                  { id: 'home', icon: Home, label: t.home },
                  { id: 'spark', icon: Flame, label: t.spark },
                  { id: 'chat', icon: MessageCircle, label: t.chat },
                  { id: 'profile', icon: User, label: t.profile },
                ].map(item => (
                  <button key={item.id} onClick={() => navigate(item.id)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                    <item.icon className="w-5 h-5" style={{ color: C.gray }} />
                    <span className="text-sm font-medium" style={{ color: C.dark }}>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="border-t py-2" style={{ borderColor: C.border }}>
                {[
                  { id: 'market', icon: ShoppingBag, label: t.market },
                  { id: 'jobs', icon: Briefcase, label: t.jobs },
                  { id: 'academy', icon: GraduationCap, label: t.academy },
                  { id: 'users', icon: Users, label: t.users },
                ].map(item => (
                  <button key={item.id} onClick={() => navigate(item.id)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                    <item.icon className="w-5 h-5" style={{ color: C.gray }} />
                    <span className="text-sm font-medium" style={{ color: C.dark }}>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="border-t py-2" style={{ borderColor: C.border }}>
                <button onClick={() => navigate('settings')} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <Settings className="w-5 h-5" style={{ color: C.gray }} />
                  <span className="text-sm font-medium" style={{ color: C.dark }}>{t.settings}</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <Globe className="w-5 h-5" style={{ color: C.gray }} />
                  <span className="text-sm font-medium" style={{ color: C.dark }}>{t.language}</span>
                  <span className="text-sm mr-auto" style={{ color: C.gray }}>{lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : lang === 'fr' ? 'Français' : '中文'}</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <HelpCircle className="w-5 h-5" style={{ color: C.gray }} />
                  <span className="text-sm font-medium" style={{ color: C.dark }}>{t.help}</span>
                </button>
              </div>

              <div className="border-t py-2" style={{ borderColor: C.border }}>
                <button onClick={() => navigate('landing')} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <LogOut className="w-5 h-5" style={{ color: C.red }} />
                  <span className="text-sm font-medium" style={{ color: C.red }}>{t.logout}</span>
                </button>
              </div>

              <div className="px-4 py-4 text-center">
                <p className="text-xs" style={{ color: C.gray }}>{t.copyright}</p>
              </div>
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setShowMenu(false)} />
          </div>
        )}
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // CHAT
  // ═══════════════════════════════════════════════════════════
  if (page === 'chat') {
    return (
      <div className="min-h-screen w-full pb-16" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.messages}</p>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <Edit3 className="w-5 h-5" style={{ color: C.dark }} />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-full" style={{ backgroundColor: C.bg }}>
            <Search className="w-4 h-4" style={{ color: C.gray }} />
            <input type="text" placeholder={t.search} className="flex-1 bg-transparent text-sm outline-none" style={{ color: C.dark }} />
          </div>
        </div>

        {/* Conversations */}
        <div>
          {DEMO_CONVERSATIONS.map(conv => {
            const user = getUser(conv.userId);
            return (
              <button key={conv.id} onClick={() => setActiveChat(conv.id)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
                <div className="relative">
                  <img src={user.avatar} alt="" className="w-12 h-12 rounded-full" />
                  {conv.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: C.green }} />}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold" style={{ color: C.dark }}>{user.name}</p>
                  <p className="text-xs truncate" style={{ color: C.gray }}>{conv.lastMessage}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs" style={{ color: C.gray }}>{conv.time}</span>
                  {conv.unread > 0 && <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: C.primary }}>{conv.unread}</div>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // PROFILE
  // ═══════════════════════════════════════════════════════════
  if (page === 'profile') {
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('settings')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <Settings className="w-5 h-5" style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>@{currentUser.username}</p>
          </div>
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} style={{ color: C.dark }} />
          </button>
        </div>

        {/* Cover */}
        <div className="h-40 w-full relative" style={{ background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryLight} 100%)` }}>
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white">
              <img src={currentUser.avatar} alt="" className="w-full h-full" />
            </div>
          </div>
        </div>

        <div className="pt-14 pb-6 px-4 text-center" style={{ backgroundColor: C.white }}>
          <p className="font-bold text-xl" style={{ color: C.dark }}>{currentUser.name}</p>
          <p className="text-sm mt-1" style={{ color: C.gray }}>@{currentUser.username}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <MapPin className="w-4 h-4" style={{ color: C.gray }} />
            <span className="text-sm" style={{ color: C.gray }}>{currentUser.location}</span>
          </div>
          <p className="text-sm mt-3 px-4" style={{ color: C.dark }}>{currentUser.bio}</p>

          <div className="flex justify-center gap-8 mt-6">
            <div className="text-center">
              <p className="font-bold text-lg" style={{ color: C.dark }}>{currentUser.posts}</p>
              <p className="text-xs" style={{ color: C.gray }}>{t.posts}</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg" style={{ color: C.dark }}>{currentUser.followers}</p>
              <p className="text-xs" style={{ color: C.gray }}>{t.followers}</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg" style={{ color: C.dark }}>{currentUser.following}</p>
              <p className="text-xs" style={{ color: C.gray }}>{t.following}</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="flex-1 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: C.primary, color: C.white }}>
              {t.editProfile}
            </button>
            <button onClick={() => navigate('landing')} className="flex-1 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: C.bg, color: C.dark }}>
              {t.logout}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex mt-2" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          {[
            { id: 'posts', label: t.myPosts, icon: Grid3X3 },
            { id: 'sparks', label: t.sparks, icon: Flame },
            { id: 'saved', label: t.saved, icon: Bookmark },
            { id: 'liked', label: t.liked, icon: Heart },
          ].map(tab => (
            <button key={tab.id} onClick={() => setProfileTab(tab.id)} className="flex-1 flex flex-col items-center gap-1 py-3 relative">
              <tab.icon className="w-5 h-5" style={{ color: profileTab === tab.id ? C.primary : C.gray }} />
              <span className="text-xs font-medium" style={{ color: profileTab === tab.id ? C.primary : C.gray }}>{tab.label}</span>
              {profileTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ backgroundColor: C.primary }} />}
            </button>
          ))}
        </div>

        <div className="p-8 text-center">
          <p className="text-lg font-bold" style={{ color: C.gray }}>{t.emptyState}</p>
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // MARKET (السوق الجديد!)
  // ═══════════════════════════════════════════════════════════
  if (page === 'market') {
    const filtered = marketFilter === 'all' ? DEMO_MARKET : DEMO_MARKET.filter(m => m.category === marketFilter);
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.marketTitle}</p>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <Search className="w-5 h-5" style={{ color: C.dark }} />
          </button>
        </div>

        {/* Categories */}
        <div className="py-3 px-4 overflow-x-auto" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex gap-2" style={{ minWidth: 'max-content' }}>
            {[
              { id: 'all', label: t.all, icon: ShoppingBag },
              { id: 'rawMaterials', label: t.rawMaterials, icon: Package },
              { id: 'machines', label: t.machines, icon: Factory },
              { id: 'tools', label: t.tools, icon: Wrench },
              { id: 'services', label: t.services, icon: Briefcase },
            ].map(cat => (
              <button key={cat.id} onClick={() => setMarketFilter(cat.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${marketFilter === cat.id ? 'text-white' : ''}`} style={{ backgroundColor: marketFilter === cat.id ? C.primary : C.bg, color: marketFilter === cat.id ? C.white : C.gray }}>
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Listings */}
        <div className="p-4 space-y-3">
          {filtered.map(item => {
            const user = getUser(item.userId);
            const currencySymbol = item.currency === 'dzd' ? t.dzd : item.currency === 'usd' ? t.usd : item.currency === 'eur' ? t.eur : t.cny;
            return (
              <div key={item.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: C.white, border: `1px solid ${C.border}` }}>
                <div className="flex items-center gap-3 p-3">
                  <img src={user.avatar} alt="" className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-bold" style={{ color: C.dark }}>{user.name}</p>
                    <p className="text-xs" style={{ color: C.gray }}>{item.time}</p>
                  </div>
                  {item.negotiable && <span className="px-2 py-1 rounded-full text-[10px] font-bold" style={{ backgroundColor: '#fef3f0', color: C.primary }}>{t.negotiable}</span>}
                </div>
                <img src={item.images[0]} alt="" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <p className="font-bold text-lg mb-1" style={{ color: C.dark }}>{isRTL ? item.title : item.titleEn}</p>
                  <p className="text-sm mb-3 line-clamp-2" style={{ color: C.gray }}>{isRTL ? item.description : item.descriptionEn}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black" style={{ color: C.primary }}>{item.price > 0 ? `${item.price.toLocaleString()} ${currencySymbol}` : t.contact}</span>
                      {item.minOrder > 1 && <span className="text-xs block" style={{ color: C.gray }}>{t.minOrder}: {item.minOrder} {item.unit}</span>}
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 rounded-xl text-sm font-bold" style={{ backgroundColor: C.primary, color: C.white }}>{t.contact}</button>
                      <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: C.bg }}>
                        <Heart className="w-5 h-5" style={{ color: C.gray }} />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-3 text-xs" style={{ color: C.gray }}>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.location}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{item.views}</span>
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{item.likes}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // JOBS
  // ═══════════════════════════════════════════════════════════
  if (page === 'jobs') {
    const filtered = jobFilter === 'all' ? DEMO_JOBS : DEMO_JOBS.filter(j => j.type === jobFilter);
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.jobsTitle}</p>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <Search className="w-5 h-5" style={{ color: C.dark }} />
          </button>
        </div>

        {/* Filters */}
        <div className="py-3 px-4 overflow-x-auto" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex gap-2" style={{ minWidth: 'max-content' }}>
            {[
              { id: 'all', label: t.all },
              { id: 'fullTime', label: t.fullTime },
              { id: 'partTime', label: t.partTime },
              { id: 'contract', label: t.contract },
              { id: 'freelance', label: t.freelance },
            ].map(f => (
              <button key={f.id} onClick={() => setJobFilter(f.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${jobFilter === f.id ? 'text-white' : ''}`} style={{ backgroundColor: jobFilter === f.id ? C.primary : C.bg, color: jobFilter === f.id ? C.white : C.gray }}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards */}
        <div className="p-4 space-y-3">
          {filtered.map(job => {
            const user = getUser(job.userId);
            const currencySymbol = job.currency === 'dzd' ? t.dzd : job.currency === 'usd' ? t.usd : job.currency === 'eur' ? t.eur : t.cny;
            return (
              <div key={job.id} className="rounded-2xl p-4" style={{ backgroundColor: C.white, border: `1px solid ${C.border}` }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} alt="" className="w-12 h-12 rounded-full" />
                    <div>
                      <p className="font-bold text-sm" style={{ color: C.dark }}>{isRTL && job.title ? job.title : job.titleEn}</p>
                      <p className="text-xs" style={{ color: C.gray }}>{job.company}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded-full text-[10px] font-bold" style={{ backgroundColor: C.bg, color: C.gray }}>{job.time}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 rounded-lg text-xs" style={{ backgroundColor: '#fef3f0', color: C.primary }}>{job.type}</span>
                  <span className="px-2 py-1 rounded-lg text-xs" style={{ backgroundColor: C.bg, color: C.gray }}>{job.experience}</span>
                  <span className="px-2 py-1 rounded-lg text-xs" style={{ backgroundColor: '#f0fdf4', color: C.green }}>{job.salary.toLocaleString()} {currencySymbol}</span>
                </div>
                <p className="text-sm mb-3 line-clamp-2" style={{ color: C.gray }}>{job.description}</p>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4" style={{ color: C.gray }} />
                  <span className="text-xs" style={{ color: C.gray }}>{job.location}</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: C.primary, color: C.white }}>{t.apply}</button>
                  <button className="px-4 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: C.bg, color: C.dark }}>{t.save}</button>
                </div>
                <p className="text-xs mt-2" style={{ color: C.gray }}>{job.applicants} {isRTL ? 'متقدم' : 'applicants'}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // ACADEMY
  // ═══════════════════════════════════════════════════════════
  if (page === 'academy') {
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.academyTitle}</p>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <Search className="w-5 h-5" style={{ color: C.dark }} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {DEMO_COURSES.map(course => (
            <div key={course.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: C.white, border: `1px solid ${C.border}` }}>
              <img src={course.thumbnail} alt="" className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded-lg text-[10px] font-bold" style={{ backgroundColor: '#fef3f0', color: C.primary }}>{course.category}</span>
                  <span className="px-2 py-1 rounded-lg text-[10px] font-bold" style={{ backgroundColor: C.bg, color: C.gray }}>{course.level}</span>
                  {course.price === 0 && <span className="px-2 py-1 rounded-lg text-[10px] font-bold" style={{ backgroundColor: '#f0fdf4', color: C.green }}>FREE</span>}
                </div>
                <p className="font-bold text-lg mb-1" style={{ color: C.dark }}>{isRTL && course.titleAr ? course.titleAr : course.title}</p>
                <p className="text-sm mb-3 line-clamp-2" style={{ color: C.gray }}>{isRTL && course.descriptionAr ? course.descriptionAr : course.description}</p>
                <div className="flex items-center gap-4 mb-3 text-xs" style={{ color: C.gray }}>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lessons} {t.lessons}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students}</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3" style={{ color: C.yellow }} />{course.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black" style={{ color: C.primary }}>{course.price > 0 ? `$${course.price}` : t.free}</span>
                  </div>
                  <button className="px-6 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: C.primary, color: C.white }}>{course.price === 0 ? t.watch : t.enroll}</button>
                </div>
                <p className="text-xs mt-2" style={{ color: C.gray }}>{t.by} {course.instructor}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // USERS
  // ═══════════════════════════════════════════════════════════
  if (page === 'users') {
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.usersTitle}</p>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <Search className="w-5 h-5" style={{ color: C.dark }} />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {DEMO_USERS.slice(1).map(user => (
            <div key={user.id} className="rounded-2xl p-4 flex items-center gap-3" style={{ backgroundColor: C.white, border: `1px solid ${C.border}` }}>
              <div className="relative">
                <img src={user.avatar} alt="" className="w-14 h-14 rounded-full" />
                {user.online && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: C.green }} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm" style={{ color: C.dark }}>{user.name}</p>
                  {user.isVerified && <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: C.blue }}><Award className="w-2.5 h-2.5 text-white" /></div>}
                  {user.isPro && <span className="px-1.5 py-0.5 rounded text-[9px] font-bold text-white" style={{ backgroundColor: C.primary }}>PRO</span>}
                </div>
                <p className="text-xs" style={{ color: C.gray }}>@{user.username}</p>
                <p className="text-xs mt-1" style={{ color: C.gray }}>{user.bio}</p>
                <div className="flex items-center gap-3 mt-2 text-xs" style={{ color: C.gray }}>
                  <span>{user.followers} {t.followers}</span>
                  <span>{user.following} {t.following}</span>
                  <span>{user.posts} {t.posts}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button className="px-4 py-2 rounded-xl text-xs font-bold" style={{ backgroundColor: C.primary, color: C.white }}>{t.follow}</button>
                <button className="px-4 py-2 rounded-xl text-xs font-bold" style={{ backgroundColor: C.bg, color: C.dark }}>{t.message}</button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // SETTINGS
  // ═══════════════════════════════════════════════════════════
  if (page === 'settings') {
    return (
      <div className="min-h-screen w-full pb-20" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.settings}</p>
          </div>
        </div>

        <div className="py-2">
          {[
            { icon: User, label: t.editProfile, color: C.dark },
            { icon: Lock, label: t.changePassword, color: C.dark },
            { icon: Shield, label: t.twoFactor, color: C.dark },
            { icon: Bell, label: t.notifications, color: C.dark },
            { icon: Eye, label: t.privacy, color: C.dark },
            { icon: Globe, label: t.language, color: C.dark, value: lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : lang === 'fr' ? 'Français' : '中文' },
            { icon: Moon, label: t.darkMode, color: C.dark },
            { icon: Wifi, label: t.dataSaver, color: C.dark },
            { icon: Download, label: t.downloadData, color: C.dark },
            { icon: Trash2, label: t.deleteAccount, color: C.red },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 transition-colors" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
              <item.icon className="w-5 h-5" style={{ color: item.color }} />
              <span className="text-sm font-medium flex-1 text-left" style={{ color: item.color }}>{item.label}</span>
              {item.value && <span className="text-sm" style={{ color: C.gray }}>{item.value}</span>}
              <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} style={{ color: C.gray }} />
            </button>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'chat', icon: MessageCircle, label: t.chat },
            { id: 'create', icon: Plus, label: '', isCenter: true },
            { id: 'spark', icon: Flame, label: t.spark },
            { id: 'profile', icon: User, label: t.profile }
          ].map(item => (
            <button key={item.id} onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id as any)} className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}>
              {item.isCenter ? (
                <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: C.primary }}>
                  <Plus className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  <item.icon className="w-6 h-6" style={{ color: page === item.id ? C.primary : C.gray }} />
                  <span className="text-[10px] font-medium" style={{ color: page === item.id ? C.primary : C.gray }}>{item.label}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // CREATE POST
  // ═══════════════════════════════════════════════════════════
  if (page === 'createPost') {
    return (
      <div className="min-h-screen w-full" style={{ backgroundColor: C.white, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
            <X className="w-5 h-5" style={{ color: C.dark }} />
          </button>
          <p className="font-bold" style={{ color: C.dark }}>{t.createPostBtn}</p>
          <button onClick={goBack} className="px-4 py-2 rounded-xl font-bold text-sm" style={{ backgroundColor: C.primary, color: C.white }}>{t.post}</button>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-bold text-sm" style={{ color: C.dark }}>{currentUser.name}</p>
              <p className="text-xs" style={{ color: C.gray }}>{t.public}</p>
            </div>
          </div>
          <textarea placeholder={t.whatsOnMind} className="w-full h-40 resize-none outline-none text-lg" style={{ color: C.dark }} />
          <div className="flex items-center gap-4 pt-4 border-t" style={{ borderColor: C.border }}>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: C.bg }}>
              <Image className="w-5 h-5" style={{ color: C.green }} />
              <span className="text-xs font-medium" style={{ color: C.dark }}>{t.addPhoto}</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: C.bg }}>
              <MapPin className="w-5 h-5" style={{ color: C.red }} />
              <span className="text-xs font-medium" style={{ color: C.dark }}>{t.addLocation}</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: C.bg }}>
              <Hash className="w-5 h-5" style={{ color: C.blue }} />
              <span className="text-xs font-medium" style={{ color: C.dark }}>{t.addHashtag}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // NOTIFICATIONS
  // ═══════════════════════════════════════════════════════════
  if (page === 'notifications') {
    return (
      <div className="min-h-screen w-full" style={{ backgroundColor: C.bg, direction: dir }}>
        <div className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} style={{ color: C.dark }} />
            </button>
            <p className="font-bold text-lg" style={{ color: C.dark }}>{t.notifications}</p>
          </div>
        </div>
        <div className="p-8 text-center">
          <Bell className="w-16 h-16 mx-auto mb-4" style={{ color: C.primary }} />
          <p className="text-lg font-bold" style={{ color: C.gray }}>{t.emptyState}</p>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // SPARK (Short Videos)
  // ═══════════════════════════════════════════════════════════
  if (page === 'spark') {
    return (
      <div className="min-h-screen w-full relative" style={{ backgroundColor: C.dark, direction: dir }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Flame className="w-16 h-16 mx-auto mb-4" style={{ color: C.primary }} />
            <p className="text-white text-xl font-bold mb-2">{t.sparkTitle}</p>
            <p className="text-white/60 text-sm">{t.emptyState}</p>
            <button onClick={goBack} className="mt-6 px-6 py-3 rounded-xl text-white font-bold" style={{ backgroundColor: C.primary }}>
              {isRTL ? 'العودة' : 'Back'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
