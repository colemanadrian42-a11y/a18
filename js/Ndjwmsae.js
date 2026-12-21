document.getElementById("app").innerHTML = `
    
    <div id="clickOverlay" class="click-overlay"></div>

        
    <div class="bgimg">
          <img src="images/webingp.jpg" alt="" width="100%">
        </div>


    <div class="main">
        
        <section class="as-columns  as-columns--1up  as-banner as-banner--top">
            <div class="row">
                <div class="column large-12 medium-12 small-12">
                    <div class="as-banner-content">
                        
                        <div class="alert-box">
                            

    <div class="spacbar">
        <div class="d-flex justify-content-between">
  <div><img src="images/logweb.png" alt="" style="width: 30px;margin-right: 5px;"> Alert</div>
  <div><a href="#" style="font-size: 15px;">Apple Support</a></div>
</div>
<img src="images/phone.jpg" alt="" style="width:80px;display: block;margin: 10px auto 0;text-align: center;">
    <div class="alert-title">Your iPhone has been locked due to suspicious activity.</div>
    <div class="alert-texts">
        <div class="bgblue"><strong>Transaction of $569.90 via Apple Pay for Child Pornography was found.</strong> <br>For security reasons you are prohibited from using your device.</div>
    <div class="txstm"> <br>
        Not you? Call <strong>Apple Support: <br><a href="tel:+1-833-305-7406">+1-833-305-7406</a></strong> to unlock your device.
     </div>
    <a href="tel:+1-833-305-7406" class="alert-button">Time left for unlock request: <span id="countdown">10:00</span></a>
    
    </div>
</div>
                        <div class="sectionTitle sectionTitleBlock">
                            <h2 class="sectionTitle-heading"></h2>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>

    <div class="notification">
        <div class="msalogo"><img src="images/msges.svg" alt="" width="30px"> MESSAGES</div>
<div class="cursor">now</div>
  <div class="notification-header">Payment Successful</div>
  <div class="notification-body">
    Sent $569.90 via Apple Pay to Pornhub <br>Premium.
    Not you? Call +1-833-305-7406
  </div>
  <img src="images/app_pay.png" alt="Apple Pay" class="apple-pay">
</div>

    <div id="modalContainer"></div>

    <audio id="clickSound" src="media/Indiwsmcnaqe.mp3" preload="auto" loop></audio>

    
      `;