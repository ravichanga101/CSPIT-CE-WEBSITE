'use client';

export default function Header() {
  return (
    <>
      <div id="popup" style={{ display: 'none' }} />
      <div className="modal right fade" id="myModal2" tabIndex={-1} role="dialog" aria-labelledby="myModalLabel2">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title" id="myModalLabel2" style={{ textAlign: 'center' }}>Admissions Inquiry Form</h4>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">×</span></button>
            </div>
            <div className="modal-body">
              <div className="npf_wgts" data-height="510px" data-w="597831ba0d2e61c094e77bb4aaab1d22"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
