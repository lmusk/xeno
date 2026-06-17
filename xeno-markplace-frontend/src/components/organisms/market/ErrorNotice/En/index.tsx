export interface Props {
}

export default function ErrorNoticeEn({}: Props) {
  return <>
    <div className="dialog-header">
      <div className="dialog-title">Regarding Defects and Corrective Actions</div>
    </div>
    <div className="dialog-section notice-text">
      <p className="en"><br/>[Updated on 04/18/2023 10:00 p.m. UTC: Issues Fixed Status]<br/></p>
      <p className="en"><br/>【Current Issues and Fixes in Progress】<br/></p>
      <br/>[2023/04/14 9:00 a.m. UTC]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text en">
          The charge search function in the XENO list filter is not working properly.
        </div>
      </div>

      <p><br/>【Resolved Issues and Fixes】<br/></p>
      <br/>[04/18/2023 10:00 p.m. UTC]
        <div>
          <div className="text en">
            ・ When going back to the previous screen from the XENO, WEAPON, CHARM, and NFT-ART lists, the login screen gets displayed.
          </div>
          <div className="text en">
            ・ When using the filter and sort functions in the XENO, WEAPON, CHARM, and NFT-ART lists and transitioning to each NFT detail page, the filter and sort are reset when returning to the previous page.
          </div>
          <div className="text en">
            ・ Added a note on the page where entering credit card information that credit cards that do not support 3D secure authentication cannot be used.
          </div>
      </div>

      <br/>[04/14/2023 09:00 a.m. UTC]
      <div>
        <div className="text en">
          ・ In the XENO list filter function, it was not possible to search by level and search for a combination of
          collaboration/class.
        </div>
        <div className="text en">
          ・ Clicking the clear button in the XENO list filter function did not clear the level/charge.
        </div>
        <div className="text en">
          ・ The WEAPON list filter function did not allow searching by a combination of class, rarity, and effect.
        </div>
        <div className="text en">
          ・ The CHARM list filter function did not allow searching by set effects.
        </div>
      </div>
      <br/>[2023/04/14 7:30 a.m. UTC]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text en">
          We have fixed the issue where the effect description was not being displayed on the details page of the
          WEAPON.
        </div>
      </div>
      <br/>[2023/04/13 6:30 p.m. UTC]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text en">
          The email verification time when logging in is extended from 60 seconds to 120 seconds.
        </div>
      </div>
      <br/>[2023/04/13 3:30 p.m. UTC]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text en">
          We have corrected the wrong ID displayed on the NFT.<br/>
          We apologize for any inconvenience this may have caused.<br/>
          At this time, there have been no issues or inconsistencies in the data due to the incorrect ID.<br/>
        </div>
      </div>
      <br/>[2023/04/13 3:00 p.m. UTC]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text en">There is an error in the rarity and EARN scale display of HIKARU XENO,
          which is
          currently being displayed as HIKARU GENESIS.<br/><br/>
          Incorrect: G1 GENESIS | EARN×5.0<br/>
          Correct: XENO | No EARN scale<br/><br/>
          We are working to resolve this issue as soon as possible, and we apologize for any inconvenience
          this
          may have caused.<br/>
          At present, there are no transactions for the specific NFT.
        </div>
      </div>
      <div className="text en">
        We are currently working and resolving the issues.
        <br/>We apologize for any inconvenience this may have caused.
        <br/>We appreciate your continued support of PROJECT XENO.
      </div>
    </div>
  </>;
}
